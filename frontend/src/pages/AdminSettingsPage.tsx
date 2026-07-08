import { FormEvent, useEffect, useState } from "react";
import { Loader2, Save, Settings } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { useToast } from "../context/ToastContext";
import { hexToHslTriplet } from "../lib/color";
import { getApiErrorMessage } from "../services/api";
import { getAdminSettings, updateSettings } from "../services/cms";
import type { SiteSettingsPayload } from "../types/cms";

const initialSettings: SiteSettingsPayload = {
  name: "",
  title: "",
  heroText: "",
  aboutText: "",
  email: "",
  phone: "",
  location: "",
  githubUrl: "",
  linkedInUrl: "",
  profilePictureUrl: "",
  primaryColor: "#2563eb",
};

export function AdminSettingsPage() {
  const { toast } = useToast();
  const [form, setForm] = useState<SiteSettingsPayload>(initialSettings);
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSettings() {
      try {
        const settings = await getAdminSettings();
        setForm({
          name: settings.name,
          title: settings.title,
          heroText: settings.heroText,
          aboutText: settings.aboutText,
          email: settings.email,
          phone: settings.phone ?? "",
          location: settings.location ?? "",
          githubUrl: settings.githubUrl ?? "",
          linkedInUrl: settings.linkedInUrl ?? "",
          profilePictureUrl: settings.profilePictureUrl ?? "",
          primaryColor: settings.primaryColor,
        });
      } catch (apiError) {
        setError(getApiErrorMessage(apiError, "Unable to load settings."));
      } finally {
        setIsLoading(false);
      }
    }

    loadSettings();
  }, []);

  function updateField(field: keyof SiteSettingsPayload, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsMutating(true);
    setError("");

    try {
      const savedSettings = await updateSettings({
        ...form,
        name: form.name.trim(),
        title: form.title.trim(),
        heroText: form.heroText.trim(),
        aboutText: form.aboutText.trim(),
        email: form.email.trim(),
        phone: form.phone?.trim() || null,
        location: form.location?.trim() || null,
        githubUrl: form.githubUrl?.trim() || null,
        linkedInUrl: form.linkedInUrl?.trim() || null,
        profilePictureUrl: form.profilePictureUrl?.trim() || null,
        primaryColor: form.primaryColor,
      });
      const primary = hexToHslTriplet(savedSettings.primaryColor);
      if (primary) {
        document.documentElement.style.setProperty("--primary", primary);
        document.documentElement.style.setProperty("--ring", primary);
      }
      toast({ title: "Settings saved", variant: "success" });
    } catch (apiError) {
      const message = getApiErrorMessage(apiError, "Unable to save settings.");
      setError(message);
      toast({ title: "Save failed", description: message, variant: "error" });
    } finally {
      setIsMutating(false);
    }
  }

  return (
    <main className="section-shell py-8">
      <div>
        <p className="section-kicker">CMS</p>
        <h1 className="mt-3 text-3xl font-semibold">Site Settings</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          Edit the public profile, hero copy, contact details, social links, and primary brand color.
        </p>
      </div>

      {error ? (
        <p className="mt-6 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}

      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Settings className="h-4 w-4" />
            Public Website Content
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center gap-3 py-10 text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin" />
              Loading settings...
            </div>
          ) : (
            <form className="grid gap-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium">
                  Name
                  <Input onChange={(event) => updateField("name", event.target.value)} required value={form.name} />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Title
                  <Input onChange={(event) => updateField("title", event.target.value)} required value={form.title} />
                </label>
                <label className="grid gap-2 text-sm font-medium md:col-span-2">
                  Hero Text
                  <Textarea onChange={(event) => updateField("heroText", event.target.value)} required value={form.heroText} />
                </label>
                <label className="grid gap-2 text-sm font-medium md:col-span-2">
                  About Text
                  <Textarea onChange={(event) => updateField("aboutText", event.target.value)} required value={form.aboutText} />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Email
                  <Input onChange={(event) => updateField("email", event.target.value)} required type="email" value={form.email} />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Phone
                  <Input onChange={(event) => updateField("phone", event.target.value)} value={form.phone ?? ""} />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Location
                  <Input onChange={(event) => updateField("location", event.target.value)} value={form.location ?? ""} />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Primary Color
                  <div className="grid grid-cols-[4rem_1fr] gap-3">
                    <Input
                      className="h-11 p-1"
                      onChange={(event) => updateField("primaryColor", event.target.value)}
                      type="color"
                      value={form.primaryColor}
                    />
                    <Input onChange={(event) => updateField("primaryColor", event.target.value)} required value={form.primaryColor} />
                  </div>
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  GitHub URL
                  <Input onChange={(event) => updateField("githubUrl", event.target.value)} value={form.githubUrl ?? ""} />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  LinkedIn URL
                  <Input onChange={(event) => updateField("linkedInUrl", event.target.value)} value={form.linkedInUrl ?? ""} />
                </label>
                <label className="grid gap-2 text-sm font-medium md:col-span-2">
                  Profile Picture URL
                  <Input
                    onChange={(event) => updateField("profilePictureUrl", event.target.value)}
                    placeholder="/assets/portfolio-hero.png"
                    value={form.profilePictureUrl ?? ""}
                  />
                </label>
              </div>
              <Button className="w-fit" disabled={isMutating} type="submit">
                {isMutating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Settings
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
