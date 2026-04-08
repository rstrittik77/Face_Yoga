"use client";

import { FormEvent, useState } from "react";

type ContactCategory = "Query" | "Feedback" | "Complaint";

const categories: ContactCategory[] = ["Query", "Feedback", "Complaint"];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState<ContactCategory>("Query");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    kind: "idle" | "success" | "error";
    message: string;
  }>({
    kind: "idle",
    message: "",
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ kind: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          category,
          message: message.trim(),
        }),
      });

      const result = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(result.error || "Unable to submit your message.");
      }

      setStatus({
        kind: "success",
        message:
          result.message ||
          "Thank you! Your message has been sent successfully.",
      });
      setName("");
      setEmail("");
      setCategory("Query");
      setMessage("");
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1 text-sm font-medium text-rose-900">
          <span>Name</span>
          <input
            required
            placeholder="Your full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <label className="space-y-1 text-sm font-medium text-rose-900">
          <span>Email</span>
          <input
            required
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
      </div>

      <label className="space-y-1 text-sm font-medium text-rose-900">
        <span>Category</span>
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value as ContactCategory)}
        >
          {categories.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="space-y-1 text-sm font-medium text-rose-900">
        <span>Message</span>
        <textarea
          required
          rows={5}
          placeholder="How can we help you?"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-full bg-rose-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>

      {status.kind !== "idle" && (
        <p
          className={`rounded-xl border px-4 py-3 text-sm ${
            status.kind === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {status.message}
        </p>
      )}
    </form>
  );
}
