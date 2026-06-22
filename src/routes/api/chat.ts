import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createClient } from "@supabase/supabase-js";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";
import type { Database } from "@/integrations/supabase/types";

type ChatBody = {
  id?: string;
  messages?: UIMessage[];
  data?: { threadId?: string; model?: string };
};

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const authHeader = request.headers.get("authorization") ?? "";
          const token = authHeader.replace(/^Bearer\s+/i, "").trim();
          if (!token) return new Response("Unauthorized", { status: 401 });

          const apiKey = process.env.LOVABLE_API_KEY;
          if (!apiKey) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

          const url = process.env.SUPABASE_URL!;
          const pub = process.env.SUPABASE_PUBLISHABLE_KEY!;
          const supabase = createClient<Database>(url, pub, {
            global: { headers: { Authorization: `Bearer ${token}` } },
            auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
          });
          const { data: userRes, error: userErr } = await supabase.auth.getUser(token);
          if (userErr || !userRes?.user) return new Response("Unauthorized", { status: 401 });
          const userId = userRes.user.id;

          const body = (await request.json()) as ChatBody;
          const incoming = Array.isArray(body.messages) ? body.messages : [];
          const threadId = body.data?.threadId ?? body.id;
          if (!threadId) return new Response("Missing threadId", { status: 400 });
          const modelId = body.data?.model ?? "google/gemini-3-flash-preview";

          // Confirm thread ownership and pull persona
          const { data: thread } = await supabase
            .from("threads")
            .select("id, user_id, persona_id")
            .eq("id", threadId)
            .maybeSingle();
          if (!thread || thread.user_id !== userId) {
            return new Response("Thread not found", { status: 404 });
          }

          let personaPrompt = "";
          let personaName = "";
          if (thread.persona_id) {
            const { data: persona } = await supabase
              .from("personas")
              .select("name, system_prompt")
              .eq("id", thread.persona_id)
              .maybeSingle();
            if (persona) {
              personaPrompt = persona.system_prompt;
              personaName = persona.name;
            }
          }

          const { data: memories } = await supabase
            .from("memories")
            .select("content")
            .order("created_at", { ascending: false })
            .limit(40);

          // Persist the latest user message (last UI message in payload)
          const lastUser = [...incoming].reverse().find((m) => m.role === "user");
          if (lastUser) {
            // Avoid duplicating if already saved (best-effort by id)
            const { data: existing } = await supabase
              .from("messages")
              .select("id")
              .eq("thread_id", threadId)
              .eq("role", "user")
              .order("created_at", { ascending: false })
              .limit(1)
              .maybeSingle();

            const newText = lastUser.parts
              .map((p) => (p.type === "text" ? p.text : ""))
              .join("")
              .trim();
            const existingText = existing
              ? (await supabase.from("messages").select("parts").eq("id", existing.id).single())
                  .data?.parts
              : null;
            const existingTextStr =
              existingText && Array.isArray(existingText)
                ? (existingText as Array<{ type: string; text?: string }>)
                    .map((p) => (p.type === "text" ? (p.text ?? "") : ""))
                    .join("")
                    .trim()
                : "";
            if (newText && newText !== existingTextStr) {
              await supabase.from("messages").insert({
                thread_id: threadId,
                user_id: userId,
                role: "user",
                parts: lastUser.parts as never,
              });

              // Auto-title from first user message
              const { count } = await supabase
                .from("messages")
                .select("id", { count: "exact", head: true })
                .eq("thread_id", threadId);
              if ((count ?? 0) <= 1) {
                const title = newText.slice(0, 60);
                await supabase.from("threads").update({ title }).eq("id", threadId);
              }
            }
          }

          const systemParts: string[] = [
            "You are Petratos — a warm, sharp, premium AI assistant. Respond in clean, well-structured markdown. Use short paragraphs, headings when helpful, and fenced code blocks for code. Be direct and useful.",
          ];
          if (personaPrompt) {
            systemParts.push(
              `Active persona: ${personaName}. Persona instructions:\n${personaPrompt}`,
            );
          }
          if (memories && memories.length > 0) {
            systemParts.push(
              `Long-term memory about the user (apply implicitly, never list back unless asked):\n- ${memories
                .map((m) => m.content)
                .join("\n- ")}`,
            );
          }

          const gateway = createLovableAiGatewayProvider(apiKey);
          const model = gateway(modelId);

          const result = streamText({
            model,
            system: systemParts.join("\n\n"),
            messages: await convertToModelMessages(incoming),
            onError: (err) => {
              console.error("[chat stream error]", err);
            },
          });

          return result.toUIMessageStreamResponse({
            originalMessages: incoming,
            onFinish: async ({ messages }) => {
              try {
                const last = messages[messages.length - 1];
                if (last && last.role === "assistant") {
                  await supabase.from("messages").insert({
                    thread_id: threadId,
                    user_id: userId,
                    role: "assistant",
                    parts: last.parts as never,
                  });
                  await supabase
                    .from("threads")
                    .update({ updated_at: new Date().toISOString() })
                    .eq("id", threadId);
                }
              } catch (e) {
                console.error("[chat persist error]", e);
              }
            },
          });
        } catch (e) {
          console.error("[chat route error]", e);
          const msg = e instanceof Error ? e.message : "Internal error";
          return new Response(msg, { status: 500 });
        }
      },
    },
  },
});
