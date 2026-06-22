import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listMemories, addMemory, deleteMemory } from "@/lib/memories.functions";
import { listPersonas, createPersona, deletePersona } from "@/lib/personas.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Brain, Sparkles, Trash2, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({ meta: [{ title: "Settings — Petratos" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-6 py-4">
          <Link to="/chat">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-1 h-4 w-4" /> Back to chat
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">Settings</h1>
        </div>
      </header>
      <div className="mx-auto max-w-3xl space-y-10 px-6 py-10">
        <MemoriesSection />
        <PersonasSection />
      </div>
    </div>
  );
}

function MemoriesSection() {
  const qc = useQueryClient();
  const { data: memories = [] } = useQuery({
    queryKey: ["memories"],
    queryFn: () => listMemories(),
  });
  const [content, setContent] = useState("");
  const add = useMutation({
    mutationFn: (c: string) => addMemory({ data: { content: c } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["memories"] });
      setContent("");
      toast.success("Memory saved");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Failed"),
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteMemory({ data: { id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["memories"] }),
  });

  return (
    <section>
      <div className="mb-4 flex items-center gap-2">
        <Brain className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-medium">Memory</h2>
      </div>
      <p className="mb-5 text-sm text-muted-foreground">
        Facts Petratos remembers across every conversation. Keep them short and specific.
      </p>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (content.trim()) add.mutate(content.trim());
        }}
      >
        <Input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="I prefer TypeScript over JavaScript"
        />
        <Button type="submit" disabled={add.isPending || !content.trim()}>
          <Plus className="mr-1 h-4 w-4" /> Add
        </Button>
      </form>
      <ul className="mt-5 space-y-2">
        {memories.length === 0 && (
          <li className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            No memories yet. Add things you want Petratos to remember.
          </li>
        )}
        {memories.map((m) => (
          <li
            key={m.id}
            className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3"
          >
            <span className="text-sm">{m.content}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => remove.mutate(m.id)}
              aria-label="Delete memory"
            >
              <Trash2 className="h-4 w-4 text-muted-foreground" />
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PersonasSection() {
  const qc = useQueryClient();
  const { data: personas = [] } = useQuery({
    queryKey: ["personas"],
    queryFn: () => listPersonas(),
  });
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", system_prompt: "", icon: "✨" });

  const create = useMutation({
    mutationFn: () => createPersona({ data: form }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["personas"] });
      setForm({ name: "", description: "", system_prompt: "", icon: "✨" });
      setOpen(false);
      toast.success("Persona created");
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Failed"),
  });
  const remove = useMutation({
    mutationFn: (id: string) => deletePersona({ data: { id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["personas"] }),
  });

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-medium">Personas</h2>
        </div>
        <Button size="sm" variant="outline" onClick={() => setOpen((v) => !v)}>
          <Plus className="mr-1 h-4 w-4" /> New persona
        </Button>
      </div>
      <p className="mb-5 text-sm text-muted-foreground">
        Custom AI personalities. Pick one when starting a new chat.
      </p>

      {open && (
        <form
          className="mb-6 space-y-3 rounded-xl border border-border bg-card p-5"
          onSubmit={(e) => {
            e.preventDefault();
            create.mutate();
          }}
        >
          <div className="grid gap-3 md:grid-cols-[80px_1fr]">
            <div>
              <Label>Icon</Label>
              <Input
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value.slice(0, 2) })}
                className="mt-1 text-center text-xl"
              />
            </div>
            <div>
              <Label>Name</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Startup Advisor"
                required
                className="mt-1"
              />
            </div>
          </div>
          <div>
            <Label>Description</Label>
            <Input
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Pressure-tests ideas and pricing"
              className="mt-1"
            />
          </div>
          <div>
            <Label>System prompt</Label>
            <Textarea
              value={form.system_prompt}
              onChange={(e) => setForm({ ...form, system_prompt: e.target.value })}
              placeholder="You are a sharp startup advisor. Always question assumptions, ask about traction…"
              rows={4}
              required
              className="mt-1"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={create.isPending}>
              Create persona
            </Button>
          </div>
        </form>
      )}

      <ul className="grid gap-3 md:grid-cols-2">
        {personas.length === 0 && !open && (
          <li className="col-span-full rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            No personas yet. Create one to give Petratos a custom voice.
          </li>
        )}
        {personas.map((p) => (
          <li key={p.id} className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{p.icon}</span>
                  <h3 className="font-medium">{p.name}</h3>
                </div>
                {p.description && (
                  <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                )}
              </div>
              <Button variant="ghost" size="icon" onClick={() => remove.mutate(p.id)}>
                <Trash2 className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
            <p className="mt-3 line-clamp-3 text-xs text-muted-foreground">{p.system_prompt}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
