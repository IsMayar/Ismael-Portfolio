import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from "react";
import { CheckCircle2, Info, XCircle } from "lucide-react";
import { cn } from "../lib/utils";

type ToastVariant = "success" | "error" | "info";

interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
}

interface ToastMessage extends ToastInput {
  id: number;
  variant: ToastVariant;
}

interface ToastContextValue {
  toast: (toast: ToastInput) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const toastIcons = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const toast = useCallback((toastInput: ToastInput) => {
    const id = Date.now() + Math.random();
    const nextToast: ToastMessage = {
      id,
      variant: toastInput.variant ?? "info",
      title: toastInput.title,
      description: toastInput.description,
    };

    setToasts((current) => [...current, nextToast]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toastMessage) => toastMessage.id !== id));
    }, 3600);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-50 grid w-[calc(100vw-2rem)] max-w-sm gap-3">
        {toasts.map((toastMessage) => {
          const Icon = toastIcons[toastMessage.variant];
          return (
            <div
              key={toastMessage.id}
              className={cn(
                "flex gap-3 rounded-md border bg-card p-4 text-sm shadow-soft",
                toastMessage.variant === "success" && "border-accent/30",
                toastMessage.variant === "error" && "border-destructive/30",
              )}
            >
              <Icon
                className={cn(
                  "mt-0.5 h-4 w-4 shrink-0",
                  toastMessage.variant === "success" && "text-accent",
                  toastMessage.variant === "error" && "text-destructive",
                  toastMessage.variant === "info" && "text-primary",
                )}
              />
              <div>
                <p className="font-semibold">{toastMessage.title}</p>
                {toastMessage.description ? (
                  <p className="mt-1 leading-5 text-muted-foreground">{toastMessage.description}</p>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider.");
  }

  return context;
}
