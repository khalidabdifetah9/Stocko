"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ContactArray } from "@/lib/contact";

const labelStyle = "block font-dmsans text-[15px] opacity-75";

const inputStyle =
  "mt-1 h-12 w-full border-b border-line bg-transparent font-dmsans text-base outline-none transition-colors placeholder:opacity-40 focus:border-accent";

const textareaStyle =
  "mt-5 w-full resize-none bg-transparent font-dmsans border border-line px-5 py-5 text-base leading-9 outline-none transition-colors placeholder:opacity-40";
const ContactContent = () => {
  const [sentTo, setSentTo] = useState<{ name: string; email: string } | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    setSentTo({ name: String(form.get("name")), email: String(form.get("email")) });
  };

  return (
    <section className="grid lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
      <div className="px-4 md:px-8 lg:px-15 pt-12 pb-10 lg:pt-24">
        <h1 className="font-grotesk leading-[1.15] text-4xl md:text-5xl xl:text-[64px]">
          Tell us about <br className="hidden xl:block" /> your shop
        </h1>
        <p className="font-dmsans max-w-110 mt-4 text-[15px] leading-5 opacity-75">
          Ask about pricing, book a demo, or tell us how you track expiry dates
          today. A person reads every message and replies by email.
        </p>
      </div>

      <div className="border-t border-line px-4 md:px-8 lg:px-15 py-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:border-t-0 lg:border-l lg:pt-24 lg:pb-30">
        {sentTo ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-grotesk text-3xl">Message sent</h2>
            <p className="font-dmsans max-w-100 mt-3 text-[15px] leading-5 opacity-75">
              Thanks, {sentTo.name.split(" ")[0]}. We will reply to {sentTo.email} as
              soon as we can.
            </p>
            <button
              type="button"
              onClick={() => setSentTo(null)}
              className="mt-8 font-dmsans text-[15px] underline"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className={labelStyle}>
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Your name"
                className={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelStyle}>
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                className={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="message" className={labelStyle}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Which shop do you run, and how many branches?"
                className={textareaStyle}
              />
            </div>

            <button
              type="submit"
              className="h-12 self-start bg-accent px-10 font-dmsans text-[16px] tracking-wider text-forest"
            >
              Send message
            </button>
          </form>
        )}
      </div>

      <ul className="px-4 md:px-8 lg:px-15 pb-12 lg:pb-30 lg:self-end">
        {ContactArray.map((item) => (
          <li key={item.id} className="border-t border-line">
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              className={`flex items-baseline justify-between gap-6 transition-colors hover:text-accent ${
                item.featured ? "py-6" : "py-5"
              }`}
            >
              <span className="font-dmsans text-[15px] opacity-75">
                {item.label}
              </span>
              <span
                className={
                  item.featured
                    ? "font-grotesk text-3xl xl:text-4xl"
                    : "font-dmsans text-[15px]"
                }
              >
                {item.value}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ContactContent;