import { FormEvent, useEffect, useState } from "react";
import { BriefcaseBusiness, CheckCircle2, GitBranch, Loader2, Mail, MapPin, Send } from "lucide-react";
import { AnimatedBackground } from "../components/effects/AnimatedBackground";
import { FadeIn } from "../components/motion/FadeIn";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { useToast } from "../context/ToastContext";
import { sendContactMessage } from "../services/contact";
import { getPublicSettings } from "../services/cms";
import type { ContactFormPayload } from "../types/portfolio";
import type { SiteSettings } from "../types/cms";
import { trackPortfolioEvent } from "../services/analytics";

const initialForm: ContactFormPayload = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

type FormStatus = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const { toast } = useToast();
  const [form, setForm] = useState<ContactFormPayload>(initialForm);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    getPublicSettings()
      .then((loadedSettings) => {
        if (isMounted) {
          setSettings(loadedSettings);
        }
      })
      .catch(() => undefined);

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      await sendContactMessage(form);
      setStatus("success");
      setForm(initialForm);
      void trackPortfolioEvent({ eventType: "contact_submit", page: window.location.pathname });
      toast({
        title: "Message sent",
        description: "Thanks for reaching out. I will get back to you as soon as possible.",
        variant: "success",
      });
    } catch (error) {
      setStatus("error");
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setErrorMessage(message);
      toast({ title: "Message not sent", description: message, variant: "error" });
    }
  }

  function updateField(field: keyof ContactFormPayload, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <AnimatedBackground />
      <div className="section-shell relative z-10 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <FadeIn>
          <p className="section-kicker">Start a conversation</p>
          <h2 className="section-title">Have a product in mind? Let&apos;s make the next step clear.</h2>
          <p className="section-copy">
            Tell me what you are building, where the challenge is, and what success looks like. I am available for web,
            backend, database, mobile, and complete full-stack work.
          </p>

          <div className="mt-8 grid gap-3">
            <a
              className="contact-detail"
              href={`mailto:${settings?.email ?? "ismael@example.com"}`}
            >
              <span className="contact-detail-icon"><Mail className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs font-medium uppercase text-muted-foreground">Email</span>
                <span className="mt-1 block text-sm font-semibold">{settings?.email ?? "ismael@example.com"}</span>
              </span>
            </a>
            <div className="contact-detail">
              <span className="contact-detail-icon"><MapPin className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs font-medium uppercase text-muted-foreground">Location</span>
                <span className="mt-1 block text-sm font-semibold">{settings?.location ?? "Available remotely"}</span>
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                className="contact-detail"
                href={settings?.githubUrl ?? "https://github.com/"}
                rel="noreferrer"
                target="_blank"
              >
                <span className="contact-detail-icon"><GitBranch className="h-5 w-5" /></span>
                <span className="text-sm font-semibold">GitHub</span>
              </a>
              <a
                className="contact-detail"
                href={settings?.linkedInUrl ?? "https://www.linkedin.com/"}
                rel="noreferrer"
                target="_blank"
              >
                <span className="contact-detail-icon"><BriefcaseBusiness className="h-5 w-5" /></span>
                <span className="text-sm font-semibold">LinkedIn</span>
              </a>
            </div>
            <div className="mt-2 flex items-center gap-3 rounded-md border border-accent/25 bg-accent/10 px-4 py-3 text-sm font-medium">
              <CheckCircle2 className="h-5 w-5 text-accent" />
              Available for freelance and full-time opportunities
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <Card className="glass-panel">
            <CardHeader>
              <p className="text-xs font-semibold uppercase text-primary">Project inquiry</p>
              <CardTitle className="text-2xl">Send a message</CardTitle>
              <p className="text-sm leading-6 text-muted-foreground">Usually replies within one or two business days.</p>
            </CardHeader>
            <CardContent>
              <form className="grid gap-5" onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-medium">
                    Name
                    <Input
                      autoComplete="name"
                      disabled={status === "loading"}
                      name="name"
                      onChange={(event) => updateField("name", event.target.value)}
                      placeholder="Your name"
                      required
                      value={form.name}
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-medium">
                    Email
                    <Input
                      autoComplete="email"
                      disabled={status === "loading"}
                      name="email"
                      onChange={(event) => updateField("email", event.target.value)}
                      placeholder="you@example.com"
                      required
                      type="email"
                      value={form.email}
                    />
                  </label>
                </div>

                <label className="grid gap-2 text-sm font-medium">
                  Subject
                  <Input
                    name="subject"
                    disabled={status === "loading"}
                    onChange={(event) => updateField("subject", event.target.value)}
                    placeholder="Project inquiry"
                    required
                    value={form.subject}
                  />
                </label>

                <label className="grid gap-2 text-sm font-medium">
                  Message
                  <Textarea
                    name="message"
                    disabled={status === "loading"}
                    onChange={(event) => updateField("message", event.target.value)}
                    placeholder="Tell me about the application you want to build."
                    required
                    value={form.message}
                  />
                </label>

                <div aria-live="polite">
                {status === "success" ? (
                  <p className="rounded-md border border-accent/30 bg-accent/10 px-4 py-3 text-sm font-medium text-accent">
                    Your message was sent successfully.
                  </p>
                ) : null}

                {status === "error" ? (
                  <p className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                    {errorMessage}
                  </p>
                ) : null}
                </div>

                <Button className="w-full sm:w-fit" disabled={status === "loading"} type="submit">
                  {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {status === "loading" ? "Sending..." : "Send message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
