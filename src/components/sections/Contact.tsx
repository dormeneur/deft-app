"use client";

import React, { useState } from "react";
import { CONTENT } from "@/data/content";
import { Container, Section } from "@/components/ui/layout-wrappers";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { useSketch } from "@/components/sketch/store";
import { track } from "@/lib/tracking";
import { EMAIL, PHONE, PHONE_HREF } from "@/lib/site";


const formSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  msg: z.string().min(10, "Tell us a little more (at least 10 characters)"),
});

type FormValues = z.infer<typeof formSchema>;

// Border is the muted text colour, not the hairline: a field edge needs 3:1.
const FIELD = "rounded-md bg-brand-surface border-brand-muted text-[17px] md:text-[17px] text-brand-text placeholder:text-brand-muted focus-visible:border-brand-accent focus-visible:ring-brand-accent/30 aria-invalid:border-[var(--b-error)]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return <p id={id} role="alert" className="text-[var(--b-error)] text-[15px] mt-2">{message}</p>;
}

export function Contact() {
  const t = CONTENT.en;
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const business = useSketch().name.trim();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(formSchema) });

  const onSubmit = async (data: FormValues) => {
    setIsSending(true);
    setSent(false);
    // Copy to Deft Desk, the private lead list. Best-effort: email below is
    // what counts as delivered, so a failure here is only logged.
    const desk = process.env.NEXT_PUBLIC_DESK_URL;
    if (desk) {
      fetch(`${desk}/in/form`, {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name, email: data.email, message: data.msg, business }),
      }).catch((e: unknown) => console.error("Deft Desk copy failed:", e));
    }
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: data.name,
          reply_to: data.email,
          user_email: data.email,
          message: data.msg,
          to_email: EMAIL,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      // Customer confirmation. Best-effort: the enquiry already reached us, so a
      // failure here must not turn the success toast into an error.
      const replyTemplate = process.env.NEXT_PUBLIC_EMAILJS_REPLY_TEMPLATE_ID;
      if (replyTemplate) {
        emailjs
          .send(
            process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
            replyTemplate,
            { from_name: data.name, user_email: data.email },
            process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
          )
          .catch((e: unknown) => console.error("EmailJS auto-reply failed:", e));
      }
      track.formSubmission("success");
      setSent(true);
      reset();
    } catch (error: unknown) {
      console.error("EmailJS Error Details:", error);
      track.formSubmission("error");
      toast.error(`Your message didn't send. Please email us at ${EMAIL} instead.`);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Section id="contact" tone="paper" className="py-14 md:py-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] gap-14 lg:gap-20 items-start">

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6 max-w-[620px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-name" className="block text-[16px] font-medium mb-2">
                  {t.contact.fields.name}
                </label>
                <Input
                  id="contact-name"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  {...register("name")}
                  className={`h-12 px-4 ${FIELD}`}
                />
                <FieldError id="contact-name-error" message={errors.name?.message} />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-[16px] font-medium mb-2">
                  {t.contact.fields.email}
                </label>
                <Input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  {...register("email")}
                  className={`h-12 px-4 ${FIELD}`}
                />
                <FieldError id="contact-email-error" message={errors.email?.message} />
              </div>
            </div>

            <div>
              <label htmlFor="contact-msg" className="block text-[16px] font-medium mb-2">
                What do you need?
              </label>
              <Textarea
                id="contact-msg"
                rows={8}
                placeholder={t.contact.fields.msg}
                aria-invalid={!!errors.msg}
                aria-describedby={errors.msg ? "contact-msg-error" : undefined}
                {...register("msg")}
                className={`resize-none p-4 min-h-[200px] ${FIELD}`}
              />
              <FieldError id="contact-msg-error" message={errors.msg?.message} />
            </div>

            <button disabled={isSending} type="submit" className="btn-primary w-full sm:w-auto">
              {isSending ? t.contact.sending : t.contact.send}
            </button>
            <p role="status" className="text-[17px] font-medium text-brand-accent empty:hidden">{sent ? t.contact.sent : ""}</p>
          </form>

          <div className="text-[17px] leading-relaxed">
            <h2 className="font-heading text-[24px] font-semibold tracking-tight mb-3">Or reach us directly</h2>
            <CopyEmail />
            <a href={PHONE_HREF} className="link inline-flex min-h-11 items-center">{PHONE}</a>
            <SocialLinks className="mt-2" />
            <p className="mt-6 border-t border-brand-border pt-6 text-[16px] text-brand-muted">
              535 Sukhumvit Rd, Watthana, Bangkok 10110
              <br />
              Monday to Friday, 09:00 to 18:00
            </p>
          </div>

        </div>
      </Container>
    </Section>
  );
}
