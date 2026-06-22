import { Link, useParams, useNavigate } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  listThreads,
  createThread,
  renameThread,
  deleteThread,
  togglePin,
} from "@/lib/threads.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  Pin,
  PinOff,
  Pencil,
  Trash2,
  MoreHorizontal,
  Search,
  Settings,
  Sparkles,
  LogOut,
} from "lucide-react";
import { useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export function ChatSidebar() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const params = useParams({ strict: false }) as { threadId?: string };
  const activeId = params.threadId;
  const [q, setQ] = useState("");

  const { data: threads = [] } = useQuery({ queryKey: ["threads"], queryFn: () => listThreads() });

  const create = useMutation({
    mutationFn: () => createThread({ data: {} }),
    onSuccess: (t) => {
      qc.invalidateQueries({ queryKey: ["threads"] });
      navigate({ to: "/chat/$threadId", params: { threadId: t.id } });
    },
  });

  const rename = useMutation({
    mutationFn: ({ id, title }: { id: string; title: string }) =>
      renameThread({ data: { id, title } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["threads"] }),
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteThread({ data: { id } }),
    onSuccess: async (_, id) => {
      await qc.invalidateQueries({ queryKey: ["threads"] });
      if (id === activeId) navigate({ to: "/chat" });
    },
  });

  const pin = useMutation({
    mutationFn: ({ id, pinned }: { id: string; pinned: boolean }) =>
      togglePin({ data: { id, pinned } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["threads"] }),
  });

  const filtered = useMemo(
    () => threads.filter((t) => t.title.toLowerCase().includes(q.toLowerCase())),
    [threads, q],
  );
  const pinned = filtered.filter((t) => t.pinned);
  const recent = filtered.filter((t) => !t.pinned);

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground">
      <div className="flex items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-foreground">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <span className="font-semibold tracking-tight">Lumen</span>
        </Link>
      </div>

      <div className="px-3">
        <Button
          className="w-full justify-start gap-2 rounded-lg"
          onClick={() => create.mutate()}
          disabled={create.isPending}
        >
          <Plus className="h-4 w-4" />
          New chat
        </Button>
      </div>

      <div className="px-3 pt-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search chats"
            className="h-9 pl-8"
          />
        </div>
      </div>

      <nav className="mt-3 flex-1 overflow-y-auto px-2 pb-2 scroll-fade-mask">
        {pinned.length > 0 && (
          <>
            <SectionLabel>Pinned</SectionLabel>
            {pinned.map((t) => (
              <ThreadRow
                key={t.id}
                id={t.id}
                title={t.title}
                pinned={t.pinned}
                active={t.id === activeId}
                onRename={(title) => rename.mutate({ id: t.id, title })}
                onDelete={() => remove.mutate(t.id)}
                onTogglePin={() => pin.mutate({ id: t.id, pinned: !t.pinned })}
              />
            ))}
          </>
        )}
        {recent.length > 0 && (
          <>
            {pinned.length > 0 && <SectionLabel>Recent</SectionLabel>}
            {recent.map((t) => (
              <ThreadRow
                key={t.id}
                id={t.id}
                title={t.title}
                pinned={t.pinned}
                active={t.id === activeId}
                onRename={(title) => rename.mutate({ id: t.id, title })}
                onDelete={() => remove.mutate(t.id)}
                onTogglePin={() => pin.mutate({ id: t.id, pinned: !t.pinned })}
              />
            ))}
          </>
        )}
        {filtered.length === 0 && (
          <div className="px-3 py-6 text-center text-xs text-muted-foreground">No chats yet.</div>
        )}
      </nav>

      <div className="border-t border-border px-2 py-2">
        <Link to="/settings">
          <Button variant="ghost" className="w-full justify-start gap-2">
            <Settings className="h-4 w-4" /> Settings
          </Button>
        </Link>
        <Button variant="ghost" className="w-full justify-start gap-2" onClick={signOut}>
          <LogOut className="h-4 w-4" /> Sign out
        </Button>
      </div>
    </aside>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-3 mb-1 px-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
      {children}
    </div>
  );
}

function ThreadRow({
  id,
  title,
  pinned,
  active,
  onRename,
  onDelete,
  onTogglePin,
}: {
  id: string;
  title: string;
  pinned: boolean;
  active: boolean;
  onRename: (title: string) => void;
  onDelete: () => void;
  onTogglePin: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(title);

  return (
    <div
      className={`group relative my-0.5 flex items-center rounded-lg ${
        active ? "bg-surface-2" : "hover:bg-surface-2/60"
      }`}
    >
      <Link
        to="/chat/$threadId"
        params={{ threadId: id }}
        className="flex min-w-0 flex-1 items-center gap-2 px-3 py-2 text-sm"
      >
        {pinned && <Pin className="h-3 w-3 shrink-0 text-primary" />}
        {editing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onClick={(e) => e.preventDefault()}
            onBlur={() => {
              setEditing(false);
              if (draft.trim() && draft !== title) onRename(draft.trim());
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                setEditing(false);
                if (draft.trim() && draft !== title) onRename(draft.trim());
              }
              if (e.key === "Escape") {
                setEditing(false);
                setDraft(title);
              }
            }}
            className="w-full bg-transparent text-sm outline-none"
          />
        ) : (
          <span className="truncate">{title}</span>
        )}
      </Link>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            className="mr-1 hidden h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-surface group-hover:flex data-[state=open]:flex"
            aria-label="Chat options"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem onClick={onTogglePin}>
            {pinned ? <PinOff className="mr-2 h-4 w-4" /> : <Pin className="mr-2 h-4 w-4" />}
            {pinned ? "Unpin" : "Pin"}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setEditing(true)}>
            <Pencil className="mr-2 h-4 w-4" /> Rename
          </DropdownMenuItem>
          <DropdownMenuItem
            className="text-destructive focus:text-destructive"
            onClick={() => {
              onDelete();
              toast.success("Chat deleted");
            }}
          >
            <Trash2 className="mr-2 h-4 w-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
