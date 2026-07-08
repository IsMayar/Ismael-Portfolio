import { FormEvent, useEffect, useState } from "react";
import { Loader2, Mail, Send } from "lucide-react";
import { FadeIn } from "../components/motion/FadeIn";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { sendContactMessage } from "../services/contact";
import { getPublicSettings } from "../services/cms";
import type { ContactFormPayload } from "../types/portfolio";
import type { SiteSettings } from "../types/cms";

const initialForm: ContactFormPayload = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

type FormStatus = "idle" | "loading" | "success" | "error";

export function ContactSection() {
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
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  function updateField(field: keyof ContactFormPayload, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <section id="contact" className="section-pad">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <FadeIn>
          <p className="section-kicker">Contact</p>
          <h2 className="section-title">Have a project in mind? Let us talk.</h2>
          <p className="section-copy">
            Send a message about a web application, backend API, database, mobile app, or full-stack product. The form
            is wired to a backend API endpoint and includes loading, success, and error states.
          </p>

          <div className="mt-8 flex items-center gap-4 rounded-lg border border-border bg-muted/45 p-5">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold">Email</p>
              <a className="text-sm text-muted-foreground hover:text-foreground" href={`mailto:${settings?.email ?? "ismael@example.com"}`}>
                {settings?.email ?? "ismael@example.com"}
              </a>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <Card>
            <CardHeader>
              <CardTitle>Send a message</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="grid gap-5" onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-medium">
                    Name
                    <Input
                      autoComplete="name"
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
                    onChange={(event) => updateField("message", event.target.value)}
                    placeholder="Tell me about the application you want to build."
                    required
                    value={form.message}
                  />
                </label>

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

                <Button className="w-full sm:w-fit" disabled={status === "loading"} type="submit">
                  {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {status === "loading" ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
