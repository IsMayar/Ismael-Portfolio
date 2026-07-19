import { useEffect, useMemo, useState } from "react";
import { ArrowDownUp, Inbox, Mail, MailOpen, RefreshCw, Search, Trash2 } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { AdminDrawer } from "../components/admin/AdminDrawer";
import { AdminPageHeader } from "../components/admin/AdminPageHeader";
import { ConfirmDialog } from "../components/admin/ConfirmDialog";
import { Badge } from "../components/ui/badge";
import { Button, buttonVariants } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Skeleton } from "../components/ui/skeleton";
import { useToast } from "../context/ToastContext";
import { cn } from "../lib/utils";
import { deleteMessage, getMessages, markMessageRead, markMessageUnread } from "../services/admin";
import { getApiErrorMessage } from "../services/api";
import type { ContactMessage } from "../types/admin";

type MessageFilter = "all" | "read" | "unread";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function matchesSearch(message: ContactMessage, query: string) {
  const normalizedQuery = query.trim().toLowerCase();
  return !normalizedQuery
    || [message.name, message.email, message.subject, message.message].join(" ").toLowerCase().includes(normalizedQuery);
}

export function AdminMessagesPage() {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [deleteCandidate, setDeleteCandidate] = useState<ContactMessage | null>(null);
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [filter, setFilter] = useState<MessageFilter>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState("");

  async function loadMessages() {
    setIsLoading(true);
    setError("");
    try {
      setMessages(await getMessages());
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, "Unable to load messages."));
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadMessages();
  }, []);

  useEffect(() => {
    setSearch(searchParams.get("search") ?? "");
  }, [searchParams]);

  const filteredMessages = useMemo(() => {
    return messages
      .filter((message) => filter === "all" || (filter === "read" ? message.read : !message.read))
      .filter((message) => matchesSearch(message, search))
      .sort((first, second) => new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime());
  }, [filter, messages, search]);

  function updateMessage(updatedMessage: ContactMessage) {
    setMessages((current) => current.map((message) => (message.id === updatedMessage.id ? updatedMessage : message)));
    setSelectedMessage(updatedMessage);
  }

  async function toggleReadState(message: ContactMessage) {
    setIsMutating(true);
    setError("");
    try {
      const updatedMessage = message.read
        ? await markMessageUnread(message.id)
        : await markMessageRead(message.id);
      updateMessage(updatedMessage);
      toast({ title: updatedMessage.read ? "Message marked as read" : "Message marked as unread", variant: "success" });
    } catch (apiError) {
      const messageText = getApiErrorMessage(apiError, "Unable to update the message.");
      setError(messageText);
      toast({ title: "Update failed", description: messageText, variant: "error" });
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
      await deleteMessage(deleteCandidate.id);
      setMessages((current) => current.filter((message) => message.id !== deleteCandidate.id));
      setSelectedMessage(null);
      setDeleteCandidate(null);
      toast({ title: "Message deleted", variant: "success" });
    } catch (apiError) {
      const messageText = getApiErrorMessage(apiError, "Unable to delete message.");
      setError(messageText);
      toast({ title: "Delete failed", description: messageText, variant: "error" });
    } finally {
      setIsMutating(false);
    }
  }

  return (
    <main className="admin-page">
      <AdminPageHeader
        actions={
          <Button disabled={isLoading} onClick={loadMessages} type="button" variant="outline">
            <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
            Refresh
          </Button>
        }
        description="Search inquiries, manage read status, and reply directly from your email client."
        eyebrow="Inbox"
        title="Messages"
      />

      {error ? <p className="admin-error mt-6">{error}</p> : null}

      <div className="mt-7 flex flex-col gap-3 rounded-lg border border-border bg-card p-4 md:flex-row md:items-center">
        <label className="relative block flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Search messages"
            className="pl-9"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by sender, email, subject, or message..."
            value={search}
          />
        </label>
        <label className="flex h-11 items-center gap-2 rounded-md border border-input bg-background px-3 text-sm">
          <ArrowDownUp className="h-4 w-4 text-muted-foreground" />
          <span className="sr-only">Filter messages</span>
          <select
            className="h-full min-w-32 bg-transparent text-sm outline-none"
            onChange={(event) => setFilter(event.target.value as MessageFilter)}
            value={filter}
          >
            <option value="all">All messages</option>
            <option value="unread">Unread only</option>
            <option value="read">Read only</option>
          </select>
        </label>
      </div>

      <div className="mt-5 overflow-hidden rounded-lg border border-border bg-card">
        <div className="hidden grid-cols-[1fr_1.3fr_10rem_6rem] gap-4 border-b border-border bg-muted/35 px-5 py-3 text-xs font-semibold uppercase text-muted-foreground md:grid">
          <span>Sender</span>
          <span>Subject</span>
          <span>Date</span>
          <span>Status</span>
        </div>

        {isLoading ? (
          <div className="grid gap-3 p-4" aria-label="Loading messages">
            {[0, 1, 2, 3, 4].map((item) => <Skeleton key={item} className="h-20" />)}
          </div>
        ) : null}

        {!isLoading && filteredMessages.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <Inbox className="mx-auto h-7 w-7 text-primary" />
            <h2 className="mt-4 font-semibold">No messages found</h2>
            <p className="mt-2 text-sm text-muted-foreground">Try another search or filter.</p>
          </div>
        ) : null}

        {!isLoading ? filteredMessages.map((message) => (
          <button
            key={message.id}
            className="grid w-full gap-3 border-b border-border px-5 py-4 text-left transition-colors last:border-b-0 hover:bg-muted/45 md:grid-cols-[1fr_1.3fr_10rem_6rem] md:items-center md:gap-4"
            onClick={() => setSelectedMessage(message)}
            type="button"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{message.name}</p>
              <p className="mt-1 truncate text-xs text-muted-foreground">{message.email}</p>
            </div>
            <div className="min-w-0">
              <p className={cn("truncate text-sm", !message.read && "font-semibold")}>{message.subject}</p>
              <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{message.message}</p>
            </div>
            <p className="text-xs text-muted-foreground">{formatDate(message.createdAt)}</p>
            <Badge className="w-fit" variant={message.read ? "outline" : "default"}>{message.read ? "Read" : "Unread"}</Badge>
          </button>
        )) : null}
      </div>

      <AdminDrawer
        description={selectedMessage ? `${selectedMessage.name} · ${formatDate(selectedMessage.createdAt)}` : undefined}
        isOpen={Boolean(selectedMessage)}
        onClose={() => setSelectedMessage(null)}
        title={selectedMessage?.subject ?? "Message details"}
      >
        {selectedMessage ? (
          <div className="grid gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant={selectedMessage.read ? "outline" : "default"}>{selectedMessage.read ? "Read" : "Unread"}</Badge>
              <span className="text-xs text-muted-foreground">{formatDate(selectedMessage.createdAt)}</span>
            </div>
            <div className="rounded-md border border-border bg-muted/35 p-4">
              <p className="font-semibold">{selectedMessage.name}</p>
              <a className="mt-1 block text-sm text-primary hover:underline" href={`mailto:${selectedMessage.email}`}>
                {selectedMessage.email}
              </a>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">{selectedMessage.message}</p>
            <div className="flex flex-wrap gap-3 border-t border-border pt-5">
              <Button disabled={isMutating} onClick={() => toggleReadState(selectedMessage)} type="button" variant="outline">
                {selectedMessage.read ? <Mail className="h-4 w-4" /> : <MailOpen className="h-4 w-4" />}
                Mark {selectedMessage.read ? "unread" : "read"}
              </Button>
              <a
                className={cn(buttonVariants({ variant: "secondary" }))}
                href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
              >
                <Mail className="h-4 w-4" />
                Reply
              </a>
              <Button disabled={isMutating} onClick={() => setDeleteCandidate(selectedMessage)} type="button" variant="outline">
                <Trash2 className="h-4 w-4 text-destructive" />
                Delete
              </Button>
            </div>
          </div>
        ) : null}
      </AdminDrawer>

      <ConfirmDialog
        description={deleteCandidate ? `This will permanently delete the message from ${deleteCandidate.name}.` : ""}
        isLoading={isMutating}
        isOpen={Boolean(deleteCandidate)}
        onCancel={() => setDeleteCandidate(null)}
        onConfirm={confirmDelete}
        title="Delete message?"
      />
    </main>
  );
}
