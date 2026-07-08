import { useEffect, useMemo, useState } from "react";
import { ArrowDownUp, Loader2, Mail, MailOpen, Search, Trash2 } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button, buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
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

  if (!normalizedQuery) {
    return true;
  }

  return [message.name, message.email, message.subject, message.message]
    .join(" ")
    .toLowerCase()
    .includes(normalizedQuery);
}

export function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<MessageFilter>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMessages() {
      try {
        const loadedMessages = await getMessages();
        setMessages(loadedMessages);
        setSelectedMessage(loadedMessages[0] ?? null);
      } catch (apiError) {
        setError(getApiErrorMessage(apiError, "Unable to load messages."));
      } finally {
        setIsLoading(false);
      }
    }

    loadMessages();
  }, []);

  const filteredMessages = useMemo(() => {
    return messages
      .filter((message) => {
        if (filter === "read") {
          return message.read;
        }

        if (filter === "unread") {
          return !message.read;
        }

        return true;
      })
      .filter((message) => matchesSearch(message, search))
      .sort((first, second) => new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime());
  }, [filter, messages, search]);

  function updateMessage(updatedMessage: ContactMessage) {
    setMessages((current) => current.map((message) => (message.id === updatedMessage.id ? updatedMessage : message)));
    setSelectedMessage(updatedMessage);
  }

  async function handleMarkRead(message: ContactMessage) {
    setIsMutating(true);
    setError("");

    try {
      updateMessage(await markMessageRead(message.id));
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, "Unable to mark message as read."));
    } finally {
      setIsMutating(false);
    }
  }

  async function handleMarkUnread(message: ContactMessage) {
    setIsMutating(true);
    setError("");

    try {
      updateMessage(await markMessageUnread(message.id));
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, "Unable to mark message as unread."));
    } finally {
      setIsMutating(false);
    }
  }

  async function handleDelete(message: ContactMessage) {
    const shouldDelete = window.confirm(`Delete message from ${message.name}?`);

    if (!shouldDelete) {
      return;
    }

    setIsMutating(true);
    setError("");

    try {
      await deleteMessage(message.id);
      const nextMessages = messages.filter((currentMessage) => currentMessage.id !== message.id);
      setMessages(nextMessages);
      setSelectedMessage(nextMessages[0] ?? null);
    } catch (apiError) {
      setError(getApiErrorMessage(apiError, "Unable to delete message."));
    } finally {
      setIsMutating(false);
    }
  }

  return (
    <main className="section-shell py-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="section-kicker">Inbox</p>
          <h1 className="mt-3 text-3xl font-semibold">Messages</h1>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative block min-w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" onChange={(event) => setSearch(event.target.value)} placeholder="Search messages" value={search} />
          </label>
          <label className="flex items-center gap-2 rounded-md border border-input bg-background px-3 text-sm">
            <ArrowDownUp className="h-4 w-4 text-muted-foreground" />
            <select
              className="h-10 bg-transparent text-sm outline-none"
              onChange={(event) => setFilter(event.target.value as MessageFilter)}
              value={filter}
            >
              <option value="all">All</option>
              <option value="unread">Unread</option>
              <option value="read">Read</option>
            </select>
          </label>
        </div>
      </div>

      {error ? (
        <p className="mt-6 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}

      {isLoading ? (
        <div className="mt-12 flex items-center gap-3 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading messages...
        </div>
      ) : null}

      {!isLoading ? (
        <div className="mt-8 grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg">{filteredMessages.length} messages</CardTitle>
            </CardHeader>
            <CardContent className="grid max-h-[38rem] gap-3 overflow-auto">
              {filteredMessages.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">No messages found.</p>
              ) : null}

              {filteredMessages.map((message) => (
                <button
                  key={message.id}
                  className={cn(
                    "grid rounded-md border border-border p-4 text-left transition-colors hover:bg-muted/70",
                    selectedMessage?.id === message.id && "border-primary bg-primary/5",
                  )}
                  onClick={() => setSelectedMessage(message)}
                  type="button"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{message.subject}</p>
                      <p className="mt-1 truncate text-sm text-muted-foreground">{message.name} - {message.email}</p>
                    </div>
                    <Badge variant={message.read ? "outline" : "default"}>{message.read ? "Read" : "Unread"}</Badge>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">{message.message}</p>
                  <p className="mt-3 text-xs text-muted-foreground">{formatDate(message.createdAt)}</p>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Message Details</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedMessage ? (
                <div className="grid gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-2xl font-semibold">{selectedMessage.subject}</h2>
                      <Badge variant={selectedMessage.read ? "outline" : "default"}>
                        {selectedMessage.read ? "Read" : "Unread"}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{formatDate(selectedMessage.createdAt)}</p>
                  </div>

                  <div className="grid gap-2 rounded-md border border-border bg-muted/35 p-4">
                    <p className="font-semibold">{selectedMessage.name}</p>
                    <a className="text-sm text-primary hover:underline" href={`mailto:${selectedMessage.email}`}>
                      {selectedMessage.email}
                    </a>
                  </div>

                  <p className="whitespace-pre-wrap leading-7 text-muted-foreground">{selectedMessage.message}</p>

                  <div className="flex flex-wrap gap-3">
                    {selectedMessage.read ? (
                      <Button disabled={isMutating} onClick={() => handleMarkUnread(selectedMessage)} variant="outline" type="button">
                        <Mail className="h-4 w-4" />
                        Mark Unread
                      </Button>
                    ) : (
                      <Button disabled={isMutating} onClick={() => handleMarkRead(selectedMessage)} variant="outline" type="button">
                        <MailOpen className="h-4 w-4" />
                        Mark Read
                      </Button>
                    )}
                    <a
                      className={cn(buttonVariants({ variant: "secondary" }))}
                      href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                    >
                      <Mail className="h-4 w-4" />
                      Reply
                    </a>
                    <Button disabled={isMutating} onClick={() => handleDelete(selectedMessage)} variant="outline" type="button">
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="py-8 text-center text-sm text-muted-foreground">Select a message to view details.</p>
              )}
            </CardContent>
          </Card>
        </div>
      ) : null}
    </main>
  );
}
