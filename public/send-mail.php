<?php
/**
 * PCHelperTeam contact form handler (cPanel / Apache + PHP).
 * Receives a POST from the site form and emails every field to you.
 *
 * Responses are JSON:  { "success": true|false, "message": "..." }
 * Status codes: 200 sent, 400 bad input, 405 wrong method, 500 mail failed.
 */

// =====================================================================
// CONFIGURATION - edit this block only
// =====================================================================

// --- Resend (HTTPS API; tried first when a key is set) ---
// Paste your Resend API key (starts with re_). Leave the placeholder to skip Resend.
$resendApiKey = 'PASTE_YOUR_RESEND_API_KEY_HERE';
// Until pchelperteam.com is VERIFIED in Resend (resend.com/domains), use the
// test sender below: Resend then delivers only to the Resend account owner's
// email (pcht.ss@gmail.com). Once the domain shows "Verified",
// change this to: 'PCHelperTeam <no-reply@pchelperteam.com>'
$resendFrom = 'PCHelperTeam <onboarding@resend.dev>';

// --- SMTP (authenticated; used as a fallback, or on its own without Resend) ---
// Create the mailbox in cPanel > Email Accounts, then put its details here.
$smtpHost = 'mail.pchelperteam.com';   // fallback option: 'localhost'
$smtpPort = 465;                       // 465 = SSL (recommended), 587 = STARTTLS
$smtpUser = 'no-reply@pchelperteam.com';
$smtpPass = 'YOUR_CPANEL_EMAIL_PASSWORD';

// If the main host fails, also try this one (set '' to disable).
$smtpFallbackHost = 'localhost';

// --- Recipients ---
$toEmail = 'info@pchelperteam.com';    // comma-separate for several inboxes
$ccEmail = 'pcht.ss@gmail.com'; // optional copy, '' for none

// --- Sender shown on the email (must be on your own domain) ---
$fromEmail = $smtpUser;
$fromName  = 'PCHelperTeam Website';

// Timezone used for the timestamp in the email.
$timezone = 'America/Los_Angeles';

// SMTP failures are written here (blocked from the web by .htaccess).
// Contains server responses only - never passwords or message contents.
$errorLog = __DIR__ . '/mail-error.log';

// --- Optional secrets file (keeps the API key out of this file) ---
// If resend-secret.php exists next to this script it may return an array with
// RESEND_API_KEY, RESEND_FROM_EMAIL and RESEND_TO_EMAIL, which override the
// values above. It is git-ignored and blocked from the web by .htaccess.
$secretsFile = __DIR__ . '/resend-secret.php';
if (is_file($secretsFile)) {
    $secrets = include $secretsFile;
    if (is_array($secrets)) {
        if (!empty($secrets['RESEND_API_KEY']))    { $resendApiKey = $secrets['RESEND_API_KEY']; }
        if (!empty($secrets['RESEND_FROM_EMAIL'])) { $resendFrom   = $secrets['RESEND_FROM_EMAIL']; }
        if (!empty($secrets['RESEND_TO_EMAIL']))   { $toEmail = $secrets['RESEND_TO_EMAIL']; $ccEmail = ''; }
    }
}

// =====================================================================
// END CONFIGURATION
// =====================================================================

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond($code, $success, $message) {
    http_response_code($code);
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}

function log_error($msg) {
    global $errorLog;
    if (!empty($errorLog)) {
        @file_put_contents($errorLog, '[' . date('Y-m-d H:i:s T') . '] ' . $msg . "\n", FILE_APPEND | LOCK_EX);
    }
}

/** Single-line field: strip tags and any CR/LF (header-injection safe). */
function clean_line($v, $max = 200) {
    $v = trim(preg_replace('/\s+/', ' ', strip_tags((string)($v ?? ''))));
    return function_exists('mb_substr') ? mb_substr($v, 0, $max, 'UTF-8') : substr($v, 0, $max);
}

/** Multi-line field: strip tags, normalise newlines, cap length. */
function clean_text($v, $max = 5000) {
    $v = trim(strip_tags((string)($v ?? '')));
    $v = str_replace(["\r\n", "\r"], "\n", $v);
    return function_exists('mb_substr') ? mb_substr($v, 0, $max, 'UTF-8') : substr($v, 0, $max);
}

/** Encode a header value that may contain non-ASCII characters. */
function enc_header($v) {
    return preg_match('/[^\x20-\x7E]/', $v) ? '=?UTF-8?B?' . base64_encode($v) . '?=' : $v;
}

/** Escape HTML entities safely for HTML email bodies. */
function esc_html($v) {
    return htmlspecialchars((string)$v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** Talk to an SMTP server over a socket. Returns true or an error string. */
function smtp_send($host, $port, $secure, $user, $pass, $fromEmail, $toList, $data) {
    $remote = ($secure === 'ssl' ? 'ssl://' : '') . $host . ':' . $port;
    // The server certificate is issued for your domain, not 'localhost'.
    $local = in_array(strtolower($host), ['localhost', '127.0.0.1', '::1'], true);
    $ctx = stream_context_create(['ssl' => [
        'verify_peer' => !$local, 'verify_peer_name' => !$local, 'SNI_enabled' => true,
    ]]);
    $fp = @stream_socket_client($remote, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) return "connect failed: $errstr ($errno)";
    stream_set_timeout($fp, 15);

    $read = function () use ($fp) {
        $out = '';
        while (($line = fgets($fp, 515)) !== false) {
            $out .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') break;
        }
        return $out;
    };
    $cmd = function ($c, $expect) use ($fp, $read) {
        if ($c !== null) fwrite($fp, $c . "\r\n");
        $r = $read();
        return (strpos($r, (string)$expect) === 0) ? true : trim($r);
    };

    $ehloHost = $_SERVER['SERVER_NAME'] ?? 'localhost';
    if (($r = $cmd(null, 220)) !== true) return "greeting: $r";
    if (($r = $cmd("EHLO $ehloHost", 250)) !== true) return "EHLO: $r";

    if ($secure === 'tls') {
        if (($r = $cmd('STARTTLS', 220)) !== true) return "STARTTLS: $r";
        if (!@stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) return 'TLS negotiation failed';
        if (($r = $cmd("EHLO $ehloHost", 250)) !== true) return "EHLO(tls): $r";
    }
    if ($user !== '') {
        if (($r = $cmd('AUTH LOGIN', 334)) !== true) return "AUTH: $r";
        if (($r = $cmd(base64_encode($user), 334)) !== true) return "AUTH user: $r";
        if (($r = $cmd(base64_encode($pass), 235)) !== true) return "AUTH failed (check SMTP user/password): $r";
    }
    if (($r = $cmd("MAIL FROM:<$fromEmail>", 250)) !== true) return "MAIL FROM: $r";
    foreach ($toList as $rcpt) {
        if (($r = $cmd("RCPT TO:<$rcpt>", 250)) !== true) return "RCPT TO $rcpt: $r";
    }
    if (($r = $cmd('DATA', 354)) !== true) return "DATA: $r";
    // dot-stuffing, then terminator
    $data = preg_replace('/^\./m', '..', str_replace("\r\n", "\n", $data));
    fwrite($fp, str_replace("\n", "\r\n", $data) . "\r\n.\r\n");
    if (($r = $read()) === '' || strpos($r, '250') !== 0) return 'message rejected: ' . trim($r);
    @fwrite($fp, "QUIT\r\n");
    fclose($fp);
    return true;
}

/** Send one email through the Resend HTTPS API. Returns true or an error string. */
function resend_send($apiKey, $from, $to, $replyTo, $subject, $text, $html = '') {
    $data = [
        'from'    => $from,
        'to'      => [$to],
        'subject' => $subject,
        'text'    => $text,
    ];
    if ($html !== '') {
        $data['html'] = $html;
    }
    if ($replyTo !== null && $replyTo !== '') {
        $data['reply_to'] = $replyTo;
    }
    $payload = json_encode($data);
    $headers = [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json',
        'User-Agent: pchelperteam-contact-form/1.0',
    ];
    $code = 0; $resp = ''; $err = '';
    if (function_exists('curl_init')) {
        $ch = curl_init('https://api.resend.com/emails');
        curl_setopt_array($ch, [
            CURLOPT_POST           => true,
            CURLOPT_POSTFIELDS     => $payload,
            CURLOPT_HTTPHEADER     => $headers,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT        => 20,
            CURLOPT_CONNECTTIMEOUT => 10,
        ]);
        $resp = curl_exec($ch);
        $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $err  = curl_error($ch);
        curl_close($ch);
    } else {
        $ctx = stream_context_create(['http' => [
            'method' => 'POST', 'header' => implode("\r\n", $headers), 'content' => $payload,
            'timeout' => 20, 'ignore_errors' => true,
        ]]);
        $resp = @file_get_contents('https://api.resend.com/emails', false, $ctx);
        if (isset($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $m)) {
            $code = (int)$m[1];
        }
        if ($resp === false) { $err = 'request failed'; $resp = ''; }
    }
    if ($code >= 200 && $code < 300) return true;
    return "HTTP $code " . ($err !== '' ? "($err) " : '') . substr((string)$resp, 0, 300);
}

// ---- Request checks -------------------------------------------------
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, false, 'Method not allowed.');
}

// Honeypot: bots fill this hidden field, humans never see it.
if (!empty($_POST['company_fax'])) {
    respond(200, true, 'Thanks! Your message has been sent.');
}

$formType = strtolower(clean_line($_POST['form_type'] ?? 'contact', 30));
$pageUrl  = clean_line($_POST['page_url'] ?? ($_SERVER['HTTP_REFERER'] ?? ''), 300);

// ---- Build the email ------------------------------------------------
try { $tz = new DateTimeZone($timezone); } catch (Exception $e) { $tz = new DateTimeZone('UTC'); }
$when = (new DateTime('now', $tz))->format('l, F j, Y \a\t g:i A T');
$ip   = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$ua   = clean_line($_SERVER['HTTP_USER_AGENT'] ?? 'unknown', 200);

$htmlBody = '';
$replyToName  = '';
$replyToEmail = '';
$replyToHeader = '';

if ($formType === 'recommend') {
    $name        = clean_line($_POST['name'] ?? '', 120);
    $friendEmail = clean_line($_POST['friend_email'] ?? '', 200);
    $message     = clean_text($_POST['message'] ?? '');

    if ($name === '') {
        respond(400, false, 'Please enter your name.');
    }
    if (!filter_var($friendEmail, FILTER_VALIDATE_EMAIL)) {
        respond(400, false, "Please enter a valid email address for your friend.");
    }

    $subject = 'Website Referral: ' . $name . ' recommended a friend (' . $friendEmail . ')';

    $body  = "NEW FRIEND REFERRAL\n";
    $body .= "===================\n\n";
    $body .= "Recommended By: $name\n";
    $body .= "Friend's Email: $friendEmail\n\n";
    $body .= "Message:\n--------\n" . ($message !== '' ? $message : '(no message)') . "\n\n";
    $body .= "-------------------\n";
    $body .= "Received:   $when\n";
    $body .= 'Sent from:  ' . ($pageUrl !== '' ? $pageUrl : '(unknown page)') . "\n";
    $body .= "Visitor IP: $ip\n";
    $body .= "Browser:    $ua\n";

    $safeMsgHtml = nl2br(esc_html($message !== '' ? $message : '(no message)'));
    $htmlBody = '<!DOCTYPE html><html><body style="font-family:Arial,Helvetica,sans-serif;color:#171717;line-height:1.6;margin:0;padding:24px;background:#f4f4f5;">'
        . '<div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #d1d5db;border-radius:12px;overflow:hidden;">'
        . '<div style="background:#c81e1e;color:#ffffff;padding:20px 24px;">'
        . '<h2 style="margin:0;font-size:20px;">New PCHelperTeam Referral</h2>'
        . '</div>'
        . '<div style="padding:24px;">'
        . '<p style="margin:0 0 12px;"><strong>Recommended By:</strong> ' . esc_html($name) . '</p>'
        . '<p style="margin:0 0 16px;"><strong>Friend\'s Email:</strong> <a href="mailto:' . esc_html($friendEmail) . '" style="color:#c81e1e;">' . esc_html($friendEmail) . '</a></p>'
        . '<div style="background:#f9fafb;border-left:4px solid #c81e1e;padding:12px 16px;margin-bottom:20px;">'
        . '<p style="margin:0 0 6px;font-weight:bold;">Message</p>'
        . '<p style="margin:0;">' . $safeMsgHtml . '</p>'
        . '</div>'
        . '<hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0;">'
        . '<p style="margin:0;font-size:12px;color:#6b7280;">'
        . 'Received: ' . esc_html($when) . '<br>'
        . 'Sent from: ' . esc_html($pageUrl !== '' ? $pageUrl : '(unknown page)') . '<br>'
        . 'Visitor IP: ' . esc_html($ip)
        . '</p></div></div></body></html>';

    $successMessage = 'Thank you! Your recommendation has been sent to our team.';
} else {
    $name    = clean_line($_POST['name'] ?? '', 120);
    $email   = clean_line($_POST['email'] ?? '', 200);
    $phone   = clean_line($_POST['phone'] ?? '', 40);
    $website = clean_line($_POST['website'] ?? '', 200);
    $service = clean_line($_POST['service'] ?? '', 120);
    $message = clean_text($_POST['message'] ?? '');

    if ($name === '') {
        respond(400, false, 'Please enter your name.');
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        respond(400, false, 'Please enter a valid email address.');
    }
    if ($service === '' || $service === 'Select your Industry') {
        $service = 'Not specified';
    }

    $subject = 'New Inquiry: ' . $service . ' from ' . $name;

    $body  = "NEW WEBSITE INQUIRY\n";
    $body .= "===================\n\n";
    $body .= "Name:      $name\n";
    $body .= "Email:     $email\n";
    $body .= 'Phone:     ' . ($phone !== '' ? $phone : '(not provided)') . "\n";
    $body .= 'Website:   ' . ($website !== '' ? $website : '(not provided)') . "\n";
    $body .= "Industry:  $service\n\n";
    $body .= "Message:\n--------\n" . ($message !== '' ? $message : '(no message)') . "\n\n";
    $body .= "-------------------\n";
    $body .= "Received:  $when\n";
    $body .= 'Sent from: ' . ($pageUrl !== '' ? $pageUrl : '(unknown page)') . "\n";
    $body .= "Visitor IP: $ip\n";
    $body .= "Browser:   $ua\n";
    $body .= "\nTip: press Reply to answer $name directly.\n";

    $replyToName   = $name;
    $replyToEmail  = $email;
    $replyToHeader = $name . ' <' . $email . '>';
    $successMessage = 'Thanks! Your message has been sent. We will contact you shortly.';
}

// Recipients (validated list: To + optional CC copy)
$toList = [];
foreach (explode(',', $toEmail . ',' . $ccEmail) as $r) {
    $r = trim($r);
    if ($r !== '' && filter_var($r, FILTER_VALIDATE_EMAIL) && !in_array($r, $toList, true)) {
        $toList[] = $r;
    }
}
if (!$toList) {
    log_error('Configuration error: no valid recipient in $toEmail / $ccEmail');
    respond(500, false, 'The contact form is not configured correctly. Please call (310) 360-5060 or email info@pchelperteam.com.');
}
$resendOn = ($resendApiKey !== '' && strpos($resendApiKey, 'PASTE_') !== 0);
$smtpOn   = ($smtpPass !== '' && $smtpPass !== 'YOUR_CPANEL_EMAIL_PASSWORD');
if (!$resendOn && !$smtpOn) {
    log_error('Configuration error: set $resendApiKey and/or $smtpPass in send-mail.php');
    respond(500, false, 'The contact form is not configured yet. Please call (310) 360-5060 or email info@pchelperteam.com.');
}

/** Build the raw RFC822 message for SMTP. */
function build_raw($toList, $subject, $body, $fromName, $fromEmail, $replyName, $replyEmail, $htmlBody = '') {
    $msgHost = $_SERVER['SERVER_NAME'] ?? 'localhost';
    $lines = [
        'Date: ' . date('r'),
        'To: ' . implode(', ', $toList),
        'Subject: ' . enc_header($subject),
        'Message-ID: <' . bin2hex(random_bytes(8)) . '@' . $msgHost . '>',
        'MIME-Version: 1.0',
        'From: ' . enc_header($fromName) . ' <' . $fromEmail . '>',
    ];
    if ($replyEmail !== '') {
        $lines[] = 'Reply-To: ' . enc_header($replyName) . ' <' . $replyEmail . '>';
    }
    $lines[] = 'X-Mailer: PCHelperTeam-ContactForm/1.0 (PHP/' . PHP_VERSION . ')';

    if ($htmlBody !== '') {
        $boundary = 'pcht_' . bin2hex(random_bytes(12));
        $lines[] = 'Content-Type: multipart/alternative; boundary="' . $boundary . '"';
        return implode("\n", $lines) . "\n\n"
            . "--$boundary\n"
            . "Content-Type: text/plain; charset=UTF-8\n"
            . "Content-Transfer-Encoding: 8bit\n\n"
            . $body . "\n\n"
            . "--$boundary\n"
            . "Content-Type: text/html; charset=UTF-8\n"
            . "Content-Transfer-Encoding: 8bit\n\n"
            . $htmlBody . "\n\n"
            . "--$boundary--";
    }

    $lines[] = 'Content-Type: text/plain; charset=UTF-8';
    $lines[] = 'Content-Transfer-Encoding: 8bit';
    return implode("\n", $lines) . "\n\n" . $body;
}

$delivered = [];
$pending = $toList;

// ---- 1) Resend API: one request per recipient, so one rejected address
//         (e.g. an unverified-domain restriction) never blocks the others.
if ($resendOn) {
    $stillPending = [];
    foreach ($pending as $rcpt) {
        $r = resend_send($resendApiKey, $resendFrom, $rcpt, $replyToHeader, $subject, $body, $htmlBody);
        if ($r === true) {
            $delivered[] = $rcpt;
        } else {
            $stillPending[] = $rcpt;
            log_error("Resend to $rcpt failed: $r");
        }
    }
    $pending = $stillPending;
}

// ---- 2) Authenticated SMTP for anything Resend could not deliver ----------
if ($pending && $smtpOn) {
    $secure = ((int)$smtpPort === 465) ? 'ssl' : (((int)$smtpPort === 587) ? 'tls' : 'none');
    $hosts = [$smtpHost];
    if ($smtpFallbackHost !== '' && strcasecmp($smtpFallbackHost, $smtpHost) !== 0) {
        $hosts[] = $smtpFallbackHost;
    }
    $raw = build_raw($pending, $subject, $body, $fromName, $fromEmail, $replyToName, $replyToEmail, $htmlBody);
    foreach ($hosts as $h) {
        $res = smtp_send($h, (int)$smtpPort, $secure, $smtpUser, $smtpPass, $fromEmail, $pending, $raw);
        if ($res === true) { $delivered = array_merge($delivered, $pending); $pending = []; break; }
        log_error("SMTP via $h:$smtpPort ($secure) failed: $res");
    }
}

if ($delivered) {
    if ($pending) {
        log_error('Partial delivery. Not delivered to: ' . implode(', ', $pending));
    }
    respond(200, true, $successMessage);
}
respond(500, false, 'Sorry, we could not send your message right now. Please call (310) 360-5060 or email info@pchelperteam.com.');
