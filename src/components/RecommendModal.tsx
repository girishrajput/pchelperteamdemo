"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, X } from "lucide-react";

interface RecommendModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RecommendModal({ isOpen, onClose }: RecommendModalProps) {
  const [name, setName] = useState("");
  const [friendEmail, setFriendEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  const resetForm = () => {
    setName("");
    setFriendEmail("");
    setMessage("");
    setHoneypot("");
  };

  const handleClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setStatus("idle");
    setFeedback("");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedFriendEmail = friendEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setStatus("error");
      setFeedback("Please enter your name.");
      return;
    }
    if (!EMAIL_REGEX.test(trimmedFriendEmail)) {
      setStatus("error");
      setFeedback("Please enter a valid email address for your friend.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const formData = new FormData();
    formData.set("form_type", "recommend");
    formData.set("name", trimmedName);
    formData.set("friend_email", trimmedFriendEmail);
    formData.set("message", trimmedMessage);
    formData.set("company_fax", honeypot);
    formData.set("page_url", window.location.href);

    try {
      const res = await fetch("/send-mail.php", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      let data: { success?: boolean; message?: string } = {};
      try {
        data = await res.json();
      } catch {
        // Non-JSON reply (e.g. PHP not available on local dev server)
      }

      if (res.ok && data.success) {
        setStatus("success");
        setFeedback(
          data.message || "Thank you for recommending PCHelperTeam!"
        );
        resetForm();
        closeTimerRef.current = window.setTimeout(() => {
          handleClose();
        }, 2200);
      } else {
        setStatus("error");
        setFeedback(
          data.message ||
            "Could not send your recommendation right now. Please call (310) 360-5060 or try again."
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Network problem. Please check your connection and try again."
      );
    }
  };

  const inputStyles =
    "w-full border border-gray-light p-3 rounded-lg bg-gray-100 text-black focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recommend-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-light w-full max-w-lg relative overflow-hidden">
        <div className="p-6 pb-4 text-center relative border-b border-gray-100">
          <h2
            id="recommend-modal-title"
            className="text-2xl font-bold text-black"
          >
            Recommend Us to a Friend
          </h2>
          <p className="text-sm text-gray-dark mt-1">
            Share PCHelperTeam with someone who needs reliable IT support.
          </p>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-1.5 rounded-full text-gray-500 hover:text-black hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-4">
          {/* Honeypot: hidden from humans, filled by bots */}
          <input
            name="company_fax"
            type="text"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div>
            <label
              htmlFor="recommend-name"
              className="block text-sm font-semibold text-gray-dark mb-1"
            >
              Your Name <span className="text-primary">*</span>
            </label>
            <input
              id="recommend-name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              required
              disabled={status === "submitting"}
              className={inputStyles}
            />
          </div>

          <div>
            <label
              htmlFor="recommend-friend-email"
              className="block text-sm font-semibold text-gray-dark mb-1"
            >
              Your Friend&apos;s Email <span className="text-primary">*</span>
            </label>
            <input
              id="recommend-friend-email"
              name="friend_email"
              type="email"
              value={friendEmail}
              onChange={(e) => setFriendEmail(e.target.value)}
              placeholder="friend@example.com"
              required
              disabled={status === "submitting"}
              className={inputStyles}
            />
          </div>

          <div>
            <label
              htmlFor="recommend-message"
              className="block text-sm font-semibold text-gray-dark mb-1"
            >
              Message
            </label>
            <textarea
              id="recommend-message"
              name="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us how we can help your friend..."
              rows={4}
              disabled={status === "submitting"}
              className={inputStyles}
            />
          </div>

          {status === "success" && feedback && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-lg bg-green-50 border border-green-200 p-3 text-sm text-green-800"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0 text-green-600 mt-0.5" />
              <span>{feedback}</span>
            </div>
          )}

          {status === "error" && feedback && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800"
            >
              <AlertCircle className="w-5 h-5 shrink-0 text-primary mt-0.5" />
              <span>{feedback}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full bg-primary hover:bg-black disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-lg transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Sending...
              </>
            ) : (
              "Send Recommendation"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
