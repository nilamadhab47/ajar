import { InviteForm } from "@/features/auth/invite-form";

export default async function InviteSomeonePage({ params }: { params: Promise<{ workspaceId: string }> }) {
  const { workspaceId } = await params;
  return <InviteForm workspaceId={workspaceId} />;
}
