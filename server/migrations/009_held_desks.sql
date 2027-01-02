-- An invitee is not a member yet, so row security hides occupied desks.
-- This returns only desk ids already held in that office.

create or replace function app_held_desks(target_workspace uuid, except_invite uuid) returns setof text
language sql stable security definer set search_path = public as $$
  select desk_id from workspace_members
  where workspace_id = target_workspace
    and desk_id is not null
    and (
      app_can_see_workspace(target_workspace)
      or exists (
        select 1 from invites
        where id = except_invite
          and workspace_id = target_workspace
          and email = app_user_email()
          and accepted_at is null
          and expires_at > now()
      )
    )
  union
  select desk_id from invites
  where workspace_id = target_workspace
    and desk_id is not null
    and accepted_at is null
    and expires_at > now()
    and id is distinct from except_invite
    and (
      app_can_see_workspace(target_workspace)
      or exists (
        select 1 from invites
        where id = except_invite
          and workspace_id = target_workspace
          and email = app_user_email()
          and accepted_at is null
          and expires_at > now()
      )
    )
$$;

revoke all on function app_held_desks(uuid, uuid) from public;
grant execute on function app_held_desks(uuid, uuid) to ajar_app;
