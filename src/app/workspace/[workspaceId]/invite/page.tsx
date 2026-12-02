import { Suspense } from "react";
import { LoadingState } from "@/components/common/LoadingState";
import { InviteForm } from "@/features/auth/invite-form";

async function InviteSomeone({ params }: { params: Promise<{ workspaceId: string }> }) {
  const { workspaceId } = await params;
  return <InviteForm workspaceId={workspaceId} />;
}

export default function InviteSomeonePage({ params }: { params: Promise<{ workspaceId: string }> }) {
  return (
    <Suspense fallback={<LoadingState label="Opening the invitation…" fullscreen />}>
      <InviteSomeone params={params} />
    </Suspense>
  );
}
