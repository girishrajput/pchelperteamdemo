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

// --- SMTP (authenticated; used for every email) ---
// Create the mailbox in cPanel > Email Accounts, then put its details here.
$smtpHost = 'mail.pchelperteam.com';   // fallback option: 'localhost'
$smtpPort = 465;                       // 465 = SSL (recommended), 587 = STARTTLS
$smtpUser = 'no-reply@pchelperteam.com';
$smtpPass = 'YOUR_CPANEL_EMAIL_PASSWORD';

// If the main host fails, also try this one (set '' to disable).
$smtpFallbackHost = 'localhost';

// --- Recipients ---
$toEmail = 'info@pchelperteam.com';    // comma-separate for several inboxes
$ccEmail = 'girishkumarlodhi7@gmail.com'; // optional copy, '' for none

// --- Sender shown on the email (must be on your own domain) ---
$fromEmail = $smtpUser;
$fromName  = 'PCHelperTeam Website';

// Timezone used for the timestamp in the email.
$timezone = 'America/Los_Angeles';

// SMTP failures are written here (blocked from the web by .htaccess).
// Contains server responses only - never passwords or message contents.
$errorLog = __DIR__ . '/mail-error.log';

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
        @file_put_contents($errorLog, '[' . date('Y-m-d H:i:s T') . '] ' . $msg . "
", FILE_APPEND | LOCK_EX);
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

// ---- Request checks -------------------------------------------------
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, false, 'Method not allowed.');
}

// Honeypot: bots fill this hidden field, humans never see it.
if (!empty($_POST['company_fax'])) {
    respond(200, true, 'Thanks! Your message has been sent.');
}

$name    = clean_line($_POST['name'] ?? '', 120);
$email   = clean_line($_POST['email'] ?? '', 200);
$phone   = clean_line($_POST['phone'] ?? '', 40);
$website = clean_line($_POST['website'] ?? '', 200);
$service = clean_line($_POST['service'] ?? '', 120);
$message = clean_text($_POST['message'] ?? '');
$pageUrl = clean_line($_POST['page_url'] ?? ($_SERVER['HTTP_REFERER'] ?? ''), 300);

if ($name === '') {
    respond(400, false, 'Please enter your name.');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, false, 'Please enter a valid email address.');
}
if ($service === '' || $service === 'Select your Industry') {
    $service = 'Not specified';
}

// ---- Build the email ------------------------------------------------
try { $tz = new DateTimeZone($timezone); } catch (Exception $e) { $tz = new DateTimeZone('UTC'); }
$when = (new DateTime('now', $tz))->format('l, F j, Y \a\t g:i A T');
$ip   = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$ua   = clean_line($_SERVER['HTTP_USER_AGENT'] ?? 'unknown', 200);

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
if ($smtpPass === '' || $smtpPass === 'YOUR_CPANEL_EMAIL_PASSWORD') {
    log_error('Configuration error: $smtpPass has not been set in send-mail.php');
    respond(500, false, 'The contact form is not configured yet. Please call (310) 360-5060 or email info@pchelperteam.com.');
}

$fromHeader = enc_header($fromName) . " <$fromEmail>";
$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    "From: $fromHeader",
    'Reply-To: ' . enc_header($name) . " <$email>",
    'X-Mailer: PCHelperTeam-ContactForm/1.0 (PHP/' . PHP_VERSION . ')',
];
$subjectEnc = enc_header($subject);
$toHeader = implode(', ', $toList);

$msgHost = $_SERVER['SERVER_NAME'] ?? 'localhost';
$full = 'Date: ' . date('r') . "
"
      . "To: $toHeader
"
      . "Subject: $subjectEnc
"
      . 'Message-ID: <' . bin2hex(random_bytes(8)) . "@$msgHost>
"
      . implode("
", $headers) . "

" . $body;

// ---- Send via authenticated SMTP --------------------------------------
$secure = ((int)$smtpPort === 465) ? 'ssl' : (((int)$smtpPort === 587) ? 'tls' : 'none');
$hosts = [$smtpHost];
if ($smtpFallbackHost !== '' && strcasecmp($smtpFallbackHost, $smtpHost) !== 0) {
    $hosts[] = $smtpFallbackHost;
}

$sent = false;
foreach ($hosts as $h) {
    $res = smtp_send($h, (int)$smtpPort, $secure, $smtpUser, $smtpPass, $fromEmail, $toList, $full);
    if ($res === true) { $sent = true; break; }
    log_error("SMTP via $h:$smtpPort ($secure) failed: $res");
}

if ($sent) {
    respond(200, true, 'Thanks! Your message has been sent. We will contact you shortly.');
}
respond(500, false, 'Sorry, we could not send your message right now. Please call (310) 360-5060 or email info@pchelperteam.com.');
