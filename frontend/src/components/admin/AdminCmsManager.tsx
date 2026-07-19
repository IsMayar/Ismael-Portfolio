import { FormEvent, ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { Edit3, Inbox, Loader2, Plus, RefreshCw, Save, Search, Trash2 } from "lucide-react";
import { AdminDrawer } from "./AdminDrawer";
import { AdminPageHeader } from "./AdminPageHeader";
import { ConfirmDialog } from "./ConfirmDialog";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Skeleton } from "../ui/skeleton";
import { Textarea } from "../ui/textarea";
import { getApiErrorMessage } from "../../services/api";
import { cn } from "../../lib/utils";
import { useToast } from "../../context/ToastContext";

export type AdminFormValue = string | number | boolean;
export type AdminFormState = Record<string, AdminFormValue>;

export interface AdminFieldConfig {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "date" | "checkbox" | "tags";
  placeholder?: string;
  required?: boolean;
  helper?: string;
  min?: number;
  max?: number;
}

interface ActionHelpers<TItem> {
  refresh: () => Promise<void>;
  setMutating: (value: boolean) => void;
  showError: (error: unknown, fallback: string) => void;
  updateItemInList: (item: TItem) => void;
}

interface AdminCmsManagerProps<TItem extends { id: number }, TPayload> {
  title: string;
  eyebrow: string;
  description: string;
  emptyMessage: string;
  fields: AdminFieldConfig[];
  initialForm: AdminFormState;
  fetchItems: () => Promise<TItem[]>;
  createItem: (payload: TPayload) => Promise<TItem>;
  updateItem: (id: number, payload: TPayload) => Promise<TItem>;
  deleteItem: (id: number) => Promise<void>;
  toPayload: (form: AdminFormState) => TPayload;
  toForm: (item: TItem) => AdminFormState;
  getTitle: (item: TItem) => string;
  getDescription?: (item: TItem) => string;
  renderMeta?: (item: TItem) => ReactNode;
  renderExtraActions?: (item: TItem, helpers: ActionHelpers<TItem>) => ReactNode;
}

export function AdminCmsManager<TItem extends { id: number }, TPayload>({
  title,
  eyebrow,
  description,
  emptyMessage,
  fields,
  initialForm,
  fetchItems,
  createItem,
  updateItem,
  deleteItem,
  toPayload,
  toForm,
  getTitle,
  getDescription,
  renderMeta,
  renderExtraActions,
}: AdminCmsManagerProps<TItem, TPayload>) {
  const { toast } = useToast();
  const [items, setItems] = useState<TItem[]>([]);
  const [form, setForm] = useState<AdminFormState>(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteCandidate, setDeleteCandidate] = useState<TItem | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const editingItem = useMemo(() => items.find((item) => item.id === editingId) ?? null, [editingId, items]);
  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return items;
    }

    return items.filter((item) =>
      [getTitle(item), getDescription?.(item) ?? ""].join(" ").toLowerCase().includes(query),
    );
  }, [getDescription, getTitle, items, search]);

  const loadItems = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      setItems(await fetchItems());
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, `Unable to load ${title.toLowerCase()}.`));
    } finally {
      setIsLoading(false);
    }
  }, [fetchItems, title]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  function updateField(name: string, value: AdminFormValue) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function closeForm() {
    setEditingId(null);
    setForm(initialForm);
    setIsFormOpen(false);
    setError("");
  }

  function openCreateForm() {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setIsFormOpen(true);
  }

  function handleEdit(item: TItem) {
    setEditingId(item.id);
    setForm(toForm(item));
    setError("");
    setIsFormOpen(true);
  }

  function getValidationError() {
    const missingField = fields.find((field) => {
      if (!field.required || field.type === "checkbox") {
        return false;
      }
      return String(form[field.name] ?? "").trim().length === 0;
    });

    if (missingField) {
      return `${missingField.label} is required.`;
    }

    const invalidNumber = fields.find((field) => {
      if (field.type !== "number") {
        return false;
      }
      const value = Number(form[field.name]);
      return Number.isNaN(value) || (field.min !== undefined && value < field.min) || (field.max !== undefined && value > field.max);
    });

    return invalidNumber ? `${invalidNumber.label} is outside the allowed range.` : "";
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationError = getValidationError();

    if (validationError) {
      setError(validationError);
      toast({ title: "Check the form", description: validationError, variant: "error" });
      return;
    }

    setIsMutating(true);
    setError("");

    try {
      if (editingId) {
        const updatedItem = await updateItem(editingId, toPayload(form));
        setItems((current) => current.map((item) => (item.id === updatedItem.id ? updatedItem : item)));
        toast({ title: `${title} updated`, variant: "success" });
      } else {
        const createdItem = await createItem(toPayload(form));
        setItems((current) => [createdItem, ...current]);
        toast({ title: `${title} created`, variant: "success" });
      }

      closeForm();
    } catch (apiError) {
      const message = getApiErrorMessage(apiError, `Unable to save ${title.toLowerCase()}.`);
      setError(message);
      toast({ title: "Save failed", description: message, variant: "error" });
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
      await deleteItem(deleteCandidate.id);
      setItems((current) => current.filter((item) => item.id !== deleteCandidate.id));
      if (editingId === deleteCandidate.id) {
        closeForm();
      }
      toast({ title: `${title} deleted`, variant: "success" });
      setDeleteCandidate(null);
    } catch (apiError) {
      const message = getApiErrorMessage(apiError, `Unable to delete ${title.toLowerCase()}.`);
      setError(message);
      toast({ title: "Delete failed", description: message, variant: "error" });
    } finally {
      setIsMutating(false);
    }
  }

  function showError(apiError: unknown, fallback: string) {
    const message = getApiErrorMessage(apiError, fallback);
    setError(message);
    toast({ title: "Action failed", description: message, variant: "error" });
  }

  function updateItemInList(updatedItem: TItem) {
    setItems((current) => current.map((item) => (item.id === updatedItem.id ? updatedItem : item)));
  }

  function renderField(field: AdminFieldConfig) {
    const value = form[field.name] ?? "";

    if (field.type === "checkbox") {
      return (
        <label key={field.name} className="flex items-start gap-3 rounded-md border border-border bg-muted/30 p-4 text-sm font-medium">
          <input
            checked={Boolean(value)}
            className="mt-0.5 h-4 w-4 accent-primary"
            disabled={isMutating}
            onChange={(event) => updateField(field.name, event.target.checked)}
            type="checkbox"
          />
          <span>
            {field.label}
            {field.helper ? <span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">{field.helper}</span> : null}
          </span>
        </label>
      );
    }

    const isWide = field.type === "textarea" || field.type === "tags";

    return (
      <label key={field.name} className={cn("grid gap-2 text-sm font-medium", isWide && "sm:col-span-2")}>
        {field.label}
        {isWide ? (
          <Textarea
            className={field.type === "textarea" ? "min-h-28" : "min-h-20"}
            disabled={isMutating}
            onChange={(event) => updateField(field.name, event.target.value)}
            placeholder={field.placeholder}
            required={field.required}
            value={String(value)}
          />
        ) : (
          <Input
            disabled={isMutating}
            max={field.max}
            min={field.min}
            onChange={(event) => updateField(field.name, event.target.value)}
            placeholder={field.placeholder}
            required={field.required}
            type={field.type}
            value={String(value)}
          />
        )}
        {field.helper ? <span className="text-xs font-normal leading-5 text-muted-foreground">{field.helper}</span> : null}
      </label>
    );
  }

  const actionHelpers: ActionHelpers<TItem> = {
    refresh: loadItems,
    setMutating: setIsMutating,
    showError,
    updateItemInList,
  };

  return (
    <main className="admin-page">
      <AdminPageHeader
        actions={
          <>
            <Button disabled={isLoading} onClick={loadItems} type="button" variant="outline">
              <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
              Refresh
            </Button>
            <Button onClick={openCreateForm} type="button">
              <Plus className="h-4 w-4" />
              Add new
            </Button>
          </>
        }
        description={description}
        eyebrow={eyebrow}
        title={title}
      />

      {error && !isFormOpen ? (
        <p className="admin-error mt-6">{error}</p>
      ) : null}

      <div className="mt-7 flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold">{items.length} records</p>
          <p className="text-xs text-muted-foreground">Search, edit, or manage published content.</p>
        </div>
        <label className="relative block w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label={`Search ${title.toLowerCase()}`}
            className="pl-9"
            onChange={(event) => setSearch(event.target.value)}
            placeholder={`Search ${title.toLowerCase()}`}
            value={search}
          />
        </label>
      </div>

      {isLoading ? (
        <div className="mt-5 grid gap-4 lg:grid-cols-2" aria-label={`Loading ${title.toLowerCase()}`}>
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="rounded-lg border border-border bg-card p-5">
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="mt-3 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-4/5" />
              <div className="mt-5 flex gap-2">
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-20" />
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {!isLoading && filteredItems.length === 0 ? (
        <div className="mt-5 rounded-lg border border-dashed border-border bg-card px-6 py-14 text-center">
          <Inbox className="mx-auto h-7 w-7 text-primary" />
          <h2 className="mt-4 font-semibold">{search ? "No matching records" : emptyMessage}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {search ? "Try a different search term." : "Use the add button to create the first record."}
          </p>
        </div>
      ) : null}

      {!isLoading && filteredItems.length > 0 ? (
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {filteredItems.map((item) => (
            <article key={item.id} className="group rounded-lg border border-border bg-card p-5 shadow-soft transition-colors hover:border-primary/30">
              <div className="flex h-full flex-col">
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-lg font-semibold">{getTitle(item)}</h2>
                  {getDescription ? (
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">{getDescription(item)}</p>
                  ) : null}
                  {renderMeta ? <div className="mt-4 flex flex-wrap gap-2">{renderMeta(item)}</div> : null}
                </div>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                  {renderExtraActions ? renderExtraActions(item, actionHelpers) : null}
                  <Button disabled={isMutating} onClick={() => handleEdit(item)} size="sm" type="button" variant="outline">
                    <Edit3 className="h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    aria-label={`Delete ${getTitle(item)}`}
                    disabled={isMutating}
                    onClick={() => setDeleteCandidate(item)}
                    size="icon"
                    type="button"
                    variant="outline"
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      <AdminDrawer
        description={editingItem ? "Update the record and save your changes." : `Create a new ${title.toLowerCase()} record.`}
        isOpen={isFormOpen}
        onClose={closeForm}
        title={editingItem ? `Edit ${getTitle(editingItem)}` : `Add ${title}`}
        width="wide"
      >
        {error ? <p className="admin-error mb-5">{error}</p> : null}
        <form className="grid gap-6" onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">{fields.map(renderField)}</div>
          <div className="sticky bottom-0 -mx-5 flex flex-wrap gap-3 border-t border-border bg-background px-5 py-4 sm:-mx-6 sm:px-6">
            <Button disabled={isMutating} type="submit">
              {isMutating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {editingItem ? "Save changes" : "Create record"}
            </Button>
            <Button disabled={isMutating} onClick={closeForm} type="button" variant="outline">
              Cancel
            </Button>
          </div>
        </form>
      </AdminDrawer>

      <ConfirmDialog
        description={deleteCandidate ? `This will permanently delete “${getTitle(deleteCandidate)}”. This action cannot be undone.` : ""}
        isLoading={isMutating}
        isOpen={Boolean(deleteCandidate)}
        onCancel={() => setDeleteCandidate(null)}
        onConfirm={confirmDelete}
        title={`Delete ${title.toLowerCase()} record?`}
      />
    </main>
  );
}

export function StatusBadge({
  children,
  variant = "outline",
}: {
  children: ReactNode;
  variant?: "default" | "outline" | "secondary";
}) {
  return <Badge variant={variant}>{children}</Badge>;
}
