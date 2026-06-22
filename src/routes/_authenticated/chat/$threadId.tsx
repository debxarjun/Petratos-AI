import { createFileRoute } from "@tanstack/react-router";
import { ChatWindow } from "@/components/chat/ChatWindow";
import { getThreadMessages } from "@/lib/threads.functions";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Suspense } from "react";

export const Route = createFileRoute("/_authenticated/chat/$threadId")({
  loader: async ({ params, context }) => {
    await context.queryClient.ensureQueryData({
      queryKey: ["thread", params.threadId],
      queryFn: () => getThreadMessages({ data: { threadId: params.threadId } }),
    });
  },
  component: ChatPage,
});

function ChatPage() {
  return (
    <Suspense fallback={<div className="flex-1" />}>
      <ChatPageInner />
    </Suspense>
  );
}

function ChatPageInner() {
  const { threadId } = Route.useParams();
  const { data } = useSuspenseQuery({
    queryKey: ["thread", threadId],
    queryFn: () => getThreadMessages({ data: { threadId } }),
  });
  if (!data) {
    return (
      <div className="grid flex-1 place-items-center text-muted-foreground">Thread not found.</div>
    );
  }
  return <ChatWindow key={threadId} threadId={threadId} initialMessages={data.messages} />;
}
