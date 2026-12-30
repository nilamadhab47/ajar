"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { env } from "@/lib/env";
import { ApiError, apiRequest } from "@/services/api/api-client";
import { AuthShell, authInputClass } from "./auth-shell";
import { getAccessToken, restoreSession } from "./session";
import { STARTER_DESKS } from "./starter-desks";

type Office = { id: string; officeName: string; role: string };
type Seat = { deskId: string | null };

const place = { title: "Engineer", department: "Engineering" };

/** An owner or admin invites someone and gives them a place in the office. */
export function InviteForm({ workspaceId }: { workspaceId: string }) {
  const router = useRouter();
  const [office, setOffice] = useState<Office | null>(null);
  const [ready, setReady] = useState(false);
  const [taken, setTaken] = useState<Set<string>>(new Set());
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("member");
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [deskId, setDeskId] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!getAccessToken()) {
      const restored = await restoreSession();
      if (!restored) {
        router.replace("/login");
        return;
      }
    }
    try {
      const listed = await apiRequest<{ offices: Office[] }>("/workspaces");
      const found = listed.offices.find((item) => item.id === workspaceId) ?? null;
      setOffice(found);
      if (!found || (found.role !== "owner" && found.role !== "admin")) return;
      const [members, invites] = await Promise.all([
        apiRequest<{ members: Seat[] }>(`/workspaces/${workspaceId}/members`),
        apiRequest<{ invites: Seat[] }>(`/workspaces/${workspaceId}/invites`),
      ]);
      setTaken(new Set([...members.members, ...invites.invites].map((seat) => seat.deskId).filter((id): id is string => !!id)));
    } finally {
      setReady(true);
    }
  }, [router, workspaceId]);

  useEffect(() => {
    if (!env.apiBaseUrl) {
      router.replace("/workspace/demo/office");
      return;
    }
    void load();
  }, [load, router]);

  async function sendInvite() {
    setBusy(true);
    setMessage(null);
    try {
      const created = await apiRequest<{ deskId: string; mailed: boolean }>(`/workspaces/${workspaceId}/invites`, {
        method: "POST",
        json: {
          email: email.trim(),
          role,
          title: title.trim(),
          department: department.trim(),
          ...(deskId ? { deskId } : {}),
        },
      });
      setTaken((current) => new Set(current).add(created.deskId));
      setEmail("");
      setDeskId("");
      setMessage(created.mailed ? `The invitation is on its way. Their desk is ${created.deskId}.` : "The invitation was saved, and the email could not be sent.");
    } catch (error) {
      setMessage(error instanceof ApiError && error.status === 403
        ? "You can't invite someone into this office."
        : "Check the email, the place, and the desk, then try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!env.apiBaseUrl) {
    return (
      <AuthShell>
        <h1 className="text-xl font-semibold">Invite someone</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">Opening the office…</p>
      </AuthShell>
    );
  }

  const canInvite = office?.role === "owner" || office?.role === "admin";
  const freeDesks = STARTER_DESKS.filter((desk) => !taken.has(desk.id));

  return (
    <AuthShell>
      <h1 className="text-xl font-semibold">Invite someone</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {!ready
          ? "Opening your offices…"
          : office
            ? `A link to ${office.officeName}. It works once and lasts 7 days. Designation and department are a place in the office, not extra permissions.`
            : "This office is not one of yours."}
      </p>
      {office && !canInvite && <p className="mt-4 text-sm">An owner or an admin sends invitations.</p>}
      {canInvite && (
        <form className="mt-6 space-y-3" onSubmit={(event) => { event.preventDefault(); void sendInvite(); }}>
          <label className="block text-xs font-medium" htmlFor="invite-email">Email</label>
          <input id="invite-email" type="email" required maxLength={320} autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className={authInputClass} />
          <label className="block text-xs font-medium" htmlFor="invite-role">Role</label>
          <select id="invite-role" value={role} onChange={(event) => setRole(event.target.value)} className={authInputClass}>
            <option value="member">Member</option>
            <option value="guest">Guest</option>
            {office?.role === "owner" && <option value="owner">Owner</option>}
          </select>
          <label className="block text-xs font-medium" htmlFor="invite-title">Designation</label>
          <input id="invite-title" required maxLength={40} placeholder={place.title} value={title} onChange={(event) => setTitle(event.target.value)} className={authInputClass} />
          <label className="block text-xs font-medium" htmlFor="invite-department">Department</label>
          <input id="invite-department" required maxLength={40} placeholder={place.department} value={department} onChange={(event) => setDepartment(event.target.value)} className={authInputClass} />
          <label className="block text-xs font-medium" htmlFor="invite-desk">Desk</label>
          <select id="invite-desk" value={deskId} onChange={(event) => setDeskId(event.target.value)} className={authInputClass}>
            <option value="">Nearest free desk</option>
            {freeDesks.map((desk) => (
              <option key={desk.id} value={desk.id}>{desk.id} · {desk.area}</option>
            ))}
          </select>
          <Button variant="primary" type="submit" disabled={busy}>Send the invitation</Button>
        </form>
      )}
      {message && <p className="mt-4 text-sm" role="status">{message}</p>}
      <p className="mt-5 text-sm"><Link href="/offices" className="text-accent hover:underline">Back to your offices</Link></p>
    </AuthShell>
  );
}
