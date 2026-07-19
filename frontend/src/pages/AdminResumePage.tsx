import { FormEvent, useEffect, useState } from "react";
import { CheckCircle2, FileText, Loader2, RefreshCw, Save, Star, Trash2 } from "lucide-react";
import { AdminPageHeader } from "../components/admin/AdminPageHeader";
import { ConfirmDialog } from "../components/admin/ConfirmDialog";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Skeleton } from "../components/ui/skeleton";
import { useToast } from "../context/ToastContext";
import { getApiErrorMessage } from "../services/api";
import { createResume, deleteResume, getAdminResumes, setActiveResume } from "../services/cms";
import type { CmsResume, ResumePayload } from "../types/cms";

const initialForm: ResumePayload = {
  label: "",
  resumeUrl: "",
  active: true,
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function AdminResumePage() {
  const { toast } = useToast();
  const [resumes, setResumes] = useState<CmsResume[]>([]);
  const [form, setForm] = useState<ResumePayload>(initialForm);
  const [deleteCandidate, setDeleteCandidate] = useState<CmsResume | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState("");

  async function loadResumes() {
    setIsLoading(true);
    setError("");

    try {
      setResumes(await getAdminResumes());
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, "Unable to load resumes."));
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadResumes();
  }, []);

  function updateField(field: keyof ResumePayload, value: string | boolean) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsMutating(true);
    setError("");

    try {
      const savedResume = await createResume({
        label: form.label.trim(),
        resumeUrl: form.resumeUrl.trim(),
        active: form.active,
      });

      setResumes((current) => [savedResume, ...current.map((resume) => ({ ...resume, active: form.active ? false : resume.active }))]);
      setForm(initialForm);
      toast({ title: "Resume saved", variant: "success" });
    } catch (apiError) {
      const message = getApiErrorMessage(apiError, "Unable to save resume.");
      setError(message);
      toast({ title: "Save failed", description: message, variant: "error" });
    } finally {
      setIsMutating(false);
    }
  }

  async function handleSetActive(resume: CmsResume) {
    setIsMutating(true);
    setError("");

    try {
      const activeResume = await setActiveResume(resume.id);
      setResumes((current) => current.map((item) => ({ ...item, active: item.id === activeResume.id })));
      toast({ title: "Active resume updated", variant: "success" });
    } catch (apiError) {
      const message = getApiErrorMessage(apiError, "Unable to update active resume.");
      setError(message);
      toast({ title: "Update failed", description: message, variant: "error" });
    } finally {
      setIsMutating(false);
    }
  }

  async function confirmDelete() {
    if (!deleteCandidate) {
      return;
    }

    setIsMutating(true);
    setError("");

    try {
      await deleteResume(deleteCandidate.id);
      await loadResumes();
      setDeleteCandidate(null);
      toast({ title: "Resume deleted", variant: "success" });
    } catch (apiError) {
      const message = getApiErrorMessage(apiError, "Unable to delete resume.");
      setError(message);
      toast({ title: "Delete failed", description: message, variant: "error" });
    } finally {
      setIsMutating(false);
    }
  }

  return (
    <main className="admin-page">
      <AdminPageHeader
        actions={
          <Button disabled={isLoading} onClick={loadResumes} type="button" variant="outline">
            <RefreshCw className={isLoading ? "h-4 w-4 animate-spin" : "h-4 w-4"} />
            Refresh
          </Button>
        }
        description="Save resume URLs, choose the active document, and keep every public download button current."
        eyebrow="CMS"
        title="Resume"
      />

      {error ? <p className="admin-error mt-6">{error}</p> : null}

      <div className="mt-8 grid gap-5 xl:grid-cols-[1fr_0.82fr]">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{resumes.length} resumes</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {isLoading ? (
              <div className="grid gap-3 py-3" aria-label="Loading resumes">
                {[0, 1, 2].map((item) => <Skeleton key={item} className="h-24" />)}
              </div>
            ) : null}

            {!isLoading && resumes.length === 0 ? (
              <p className="rounded-md border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
                No resumes saved yet.
              </p>
            ) : null}

            {resumes.map((resume) => (
              <div key={resume.id} className="grid gap-4 rounded-md border border-border p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-semibold">{resume.label}</h2>
                      {resume.active ? <Badge>Active</Badge> : <Badge variant="outline">Inactive</Badge>}
                    </div>
                    <a className="mt-2 block truncate text-sm text-primary hover:underline" href={resume.resumeUrl} rel="noreferrer" target="_blank">
                      {resume.resumeUrl}
                    </a>
                    <p className="mt-2 text-xs text-muted-foreground">{formatDate(resume.createdAt)}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {!resume.active ? (
                      <Button disabled={isMutating} onClick={() => handleSetActive(resume)} size="sm" type="button" variant="secondary">
                        <Star className="h-4 w-4" />
                        Set Active
                      </Button>
                    ) : (
                      <Button disabled size="sm" type="button" variant="outline">
                        <CheckCircle2 className="h-4 w-4" />
                        Active
                      </Button>
                    )}
                    <Button
                      aria-label={`Delete ${resume.label}`}
                      disabled={isMutating}
                      onClick={() => setDeleteCandidate(resume)}
                      size="icon"
                      type="button"
                      variant="outline"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="h-4 w-4" />
              Save Resume URL
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-5" onSubmit={handleSubmit}>
              <label className="grid gap-2 text-sm font-medium">
                Label
                <Input
                  onChange={(event) => updateField("label", event.target.value)}
                  placeholder="Ismael Mayar Resume"
                  required
                  value={form.label}
                />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Resume URL
                <Input
                  onChange={(event) => updateField("resumeUrl", event.target.value)}
                  placeholder="/Ismael-Mayar-Resume.pdf or https://..."
                  required
                  value={form.resumeUrl}
                />
              </label>
              <label className="flex items-start gap-3 rounded-md border border-border bg-muted/30 p-3 text-sm font-medium">
                <input
                  checked={form.active}
                  className="mt-1 h-4 w-4 accent-primary"
                  onChange={(event) => updateField("active", event.target.checked)}
                  type="checkbox"
                />
                Set as active resume
              </label>
              <Button disabled={isMutating} type="submit">
                {isMutating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Resume
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <ConfirmDialog
        description={deleteCandidate ? `This will permanently remove “${deleteCandidate.label}” from resume management.` : ""}
        isLoading={isMutating}
        isOpen={Boolean(deleteCandidate)}
        onCancel={() => setDeleteCandidate(null)}
        onConfirm={confirmDelete}
        title="Delete resume?"
      />
    </main>
  );
}
