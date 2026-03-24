"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { PROFILE } from "@/lib/data";

type Msg = { id: string; from: "me" | "them"; text: string };

function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const QUESTIONS = [
  "Hi there! What's your name?",
  "Nice to meet you. What are you building?",
  "What timeline are you targeting?",
  "What’s the best email to reach you back?",
  "Please share your WhatsApp/phone number.",
] as const;

export function ChatContact() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [project, setProject] = useState("");
  const [timeline, setTimeline] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const [messages, setMessages] = useState<Msg[]>([
    { id: uid(), from: "them", text: QUESTIONS[0] },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function resetChat() {
    setStep(0);
    setName("");
    setProject("");
    setTimeline("");
    setEmail("");
    setPhone("");
    setDraft("");
    setSent(false);
    setBusy(false);
    setMessages([{ id: uid(), from: "them", text: QUESTIONS[0] }]);
  }

  function scheduleAutoReset() {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      resetChat();
    }, 10_000);
  }

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const placeholder = useMemo(() => {
    if (busy) return "Sending…";
    if (sent) return "Message sent. Chat will reset soon…";
    if (step === 0) return "Type your name…";
    if (step === 1) return "Tell me about your project…";
    if (step === 2) return "Timeline (e.g., 2 weeks)…";
    if (step === 3) return "Your email…";
    if (step === 4) return "Your phone / WhatsApp number…";
    if (step === 5) return "Type extra details (or type 'skip')…";
    return "Type a message…";
  }, [busy, sent, step]);

  async function sendEmail(payload: {
    from_name: string;
    reply_to: string;
    phone: string;
    project: string;
    timeline: string;
    message: string;
    conversation: string;
  }) {
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      throw new Error(
        "Missing EmailJS env vars. Set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, NEXT_PUBLIC_EMAILJS_PUBLIC_KEY.",
      );
    }

    await emailjs.send(serviceId, templateId, payload, { publicKey });
  }

  function push(from: Msg["from"], text: string) {
    setMessages((m) => [...m, { id: uid(), from, text }]);
  }

  async function onSubmit() {
    const text = draft.trim();
    if (!text || busy) return;

    push("me", text);
    setDraft("");

    if (step === 0) {
      setName(text);
      setStep(1);
      setTimeout(() => push("them", QUESTIONS[1]), 250);
      return;
    }
    if (step === 1) {
      setProject(text);
      setStep(2);
      setTimeout(() => push("them", QUESTIONS[2]), 250);
      return;
    }
    if (step === 2) {
      setTimeline(text);
      setStep(3);
      setTimeout(() => push("them", QUESTIONS[3]), 250);
      return;
    }

    if (step === 3) {
      setEmail(text);
      setStep(4);
      setTimeout(() => push("them", QUESTIONS[4]), 250);
      return;
    }

    // step 4: collect phone, then ask for optional details
    if (step === 4) {
      setPhone(text);
      setStep(5);
      setTimeout(
        () =>
          push(
            "them",
            "Perfect — I’ve got your message. I’ll reply soon. Want to add any extra details?",
          ),
        250,
      );
      return;
    }

    // step 5: send one final email with optional extra details included
    if (step === 5) {
      setBusy(true);
      try {
        const extraDetails =
          text.toLowerCase() === "skip" || text.toLowerCase() === "no"
            ? "None"
            : text;

        const transcript = [...messages, { id: "latest", from: "me" as const, text }]
          .map((m) => `${m.from === "me" ? "Client" : "Siddhant"}: ${m.text}`)
          .join("\n");

        const finalMessage = [
          `Name: ${name || "Website visitor"}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          `Project: ${project}`,
          `Timeline: ${timeline}`,
          `Extra details: ${extraDetails}`,
        ].join("\n");

        await sendEmail({
          from_name: name || "Website visitor",
          reply_to: email,
          phone,
          project,
          timeline,
          message: finalMessage,
          conversation: transcript,
        });

        setSent(true);
        push("them", "Thanks, your message has been sent successfully.");
        scheduleAutoReset();
      } catch {
        push(
          "them", 
          "I couldn't send your message right now",
        );
        scheduleAutoReset();
      } finally {
        setBusy(false);
        setTimeout(() => inputRef.current?.focus(), 50);
      }
      return;
    }
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="overflow-hidden rounded-[26px] shadow-glow ring-1 ring-white/10">
        {/* header */}
        <div className="flex items-center gap-3 bg-[#0A6A60] px-4 py-3">
          <div className="h-10 w-10 overflow-hidden rounded-full bg-white/10 ring-2 ring-white/10">
            <Image
              src="/siddhant.png"
              alt={PROFILE.name}
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-white">
              {PROFILE.name}
            </div>
            <div className="text-xs text-white/80">online</div>
          </div>
        </div>

        {/* chat area */}
        <div className="bg-[#e9e3db] px-3 py-4">
          <div className="min-h-[320px] rounded-2xl bg-[#e9e3db]">
            <div className="space-y-3">
              {messages.map((m) => {
                const isMe = m.from === "me";
                return (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className={cn("flex", isMe ? "justify-end" : "justify-start")}
                  >
                    <div
                      className={cn(
                        "max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-soft",
                        isMe
                          ? "bg-[#d9fdd3] text-slate-900"
                          : "bg-white text-slate-900",
                      )}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* input */}
          <div className="mt-4 flex items-center gap-3 rounded-full border border-black/5 bg-white px-4 py-3 shadow-soft">
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void onSubmit();
              }}
              placeholder={placeholder}
              disabled={busy || sent}
              className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500"
            />
            <button
              type="button"
              onClick={() => void onSubmit()}
              disabled={busy || sent || !draft.trim()}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full transition",
                draft.trim() && !busy && !sent
                  ? "bg-[#7be3a3] text-slate-900 hover:brightness-95"
                  : "bg-slate-100 text-slate-400",
              )}
              aria-label="Send"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

