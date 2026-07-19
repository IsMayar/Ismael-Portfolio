import { FormEvent, useEffect, useState } from "react";
import { Loader2, Save, Settings, UserRound } from "lucide-react";
import { AdminPageHeader } from "../components/admin/AdminPageHeader";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Skeleton } from "../components/ui/skeleton";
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
    <main className="admin-page">
      <AdminPageHeader
        description="Edit the public profile, hero copy, contact details, social links, and primary brand color."
        eyebrow="CMS"
        title="Site settings"
      />

      {error ? <p className="admin-error mt-6">{error}</p> : null}

      <div className="mt-8 grid gap-5 xl:grid-cols-[1fr_20rem] xl:items-start">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Settings className="h-4 w-4" />
            Public Website Content
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="grid gap-4 py-4" aria-label="Loading settings">
              <div className="grid gap-4 md:grid-cols-2">
                {[0, 1, 2, 3, 4, 5].map((item) => <Skeleton key={item} className={item > 1 ? "h-24" : "h-11"} />)}
              </div>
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
      <Card className="xl:sticky xl:top-24">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <UserRound className="h-4 w-4" />
            Live preview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-lg border border-border bg-muted/35">
            {form.profilePictureUrl ? (
              <img className="aspect-square w-full object-cover" src={form.profilePictureUrl} alt="" />
            ) : (
              <div className="grid aspect-square place-items-center bg-muted">
                <UserRound className="h-12 w-12 text-muted-foreground" />
              </div>
            )}
            <div className="p-4">
              <p className="font-semibold">{form.name || "Your name"}</p>
              <p className="mt-1 text-sm text-muted-foreground">{form.title || "Professional title"}</p>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="h-3 w-3 rounded-full border border-border" style={{ backgroundColor: form.primaryColor }} />
                {form.primaryColor}
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            This preview reflects profile and brand fields before saving.
          </p>
        </CardContent>
      </Card>
      </div>
    </main>
  );
}
