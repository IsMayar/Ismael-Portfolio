import { FormEvent, ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { Edit3, Loader2, Plus, RefreshCw, Save, Trash2, X } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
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
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState("");

  const editingItem = useMemo(() => items.find((item) => item.id === editingId) ?? null, [editingId, items]);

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

  function resetForm() {
    setEditingId(null);
    setForm(initialForm);
  }

  function handleEdit(item: TItem) {
    setEditingId(item.id);
    setForm(toForm(item));
  }

  function getValidationError() {
    const missingField = fields.find((field) => {
      if (!field.required || field.type === "checkbox") {
        return false;
      }

      return String(form[field.name] ?? "").trim().length === 0;
    });

    return missingField ? `${missingField.label} is required.` : "";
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

      resetForm();
    } catch (apiError) {
      const message = getApiErrorMessage(apiError, `Unable to save ${title.toLowerCase()}.`);
      setError(message);
      toast({ title: "Save failed", description: message, variant: "error" });
    } finally {
      setIsMutating(false);
    }
  }

  async function handleDelete(item: TItem) {
    const shouldDelete = window.confirm(`Delete ${getTitle(item)}?`);

    if (!shouldDelete) {
      return;
    }

    setIsMutating(true);
    setError("");

    try {
      await deleteItem(item.id);
      setItems((current) => current.filter((currentItem) => currentItem.id !== item.id));
      if (editingId === item.id) {
        resetForm();
      }
      toast({ title: `${title} deleted`, variant: "success" });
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
        <label key={field.name} className="flex items-start gap-3 rounded-md border border-border bg-muted/30 p-3 text-sm font-medium">
          <input
            checked={Boolean(value)}
            className="mt-1 h-4 w-4 accent-primary"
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

    const inputClassName = field.type === "textarea" || field.type === "tags" ? "sm:col-span-2" : "";

    return (
      <label key={field.name} className={cn("grid gap-2 text-sm font-medium", inputClassName)}>
        {field.label}
        {field.type === "textarea" || field.type === "tags" ? (
          <Textarea
            onChange={(event) => updateField(field.name, event.target.value)}
            placeholder={field.placeholder}
            required={field.required}
            value={String(value)}
          />
        ) : (
          <Input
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
    <main className="section-shell py-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="section-kicker">{eyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
        <Button disabled={isLoading} onClick={loadItems} type="button" variant="outline">
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      {error ? (
        <p className="mt-6 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}

      <div className="mt-8 grid gap-5 xl:grid-cols-[1fr_0.82fr]">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{items.length} records</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {isLoading ? (
              <div className="flex items-center gap-3 py-10 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                Loading {title.toLowerCase()}...
              </div>
            ) : null}

            {!isLoading && items.length === 0 ? (
              <p className="rounded-md border border-dashed border-border py-10 text-center text-sm text-muted-foreground">{emptyMessage}</p>
            ) : null}

            {items.map((item) => (
              <div key={item.id} className="grid gap-4 rounded-md border border-border bg-card p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-semibold">{getTitle(item)}</h2>
                    {getDescription ? <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted-foreground">{getDescription(item)}</p> : null}
                    {renderMeta ? <div className="mt-3 flex flex-wrap gap-2">{renderMeta(item)}</div> : null}
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    {renderExtraActions ? renderExtraActions(item, actionHelpers) : null}
                    <Button disabled={isMutating} onClick={() => handleEdit(item)} size="sm" type="button" variant="outline">
                      <Edit3 className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button disabled={isMutating} onClick={() => handleDelete(item)} size="sm" type="button" variant="outline">
                      <Trash2 className="h-4 w-4" />
                      Delete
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
              {editingItem ? <Edit3 className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {editingItem ? `Edit ${getTitle(editingItem)}` : `Add ${title}`}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">{fields.map(renderField)}</div>
              <div className="flex flex-wrap gap-3">
                <Button disabled={isMutating} type="submit">
                  {isMutating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  {editingItem ? "Save Changes" : "Create"}
                </Button>
                {editingItem ? (
                  <Button disabled={isMutating} onClick={resetForm} type="button" variant="outline">
                    <X className="h-4 w-4" />
                    Cancel
                  </Button>
                ) : null}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export function StatusBadge({ children, variant = "outline" }: { children: ReactNode; variant?: "default" | "outline" | "secondary" }) {
  return <Badge variant={variant}>{children}</Badge>;
}
