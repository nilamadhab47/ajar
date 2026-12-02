-- An invitation carries the person's place: designation, department, and desk.
-- Those are placement, not new permissions.

alter table invites add column title text;
alter table invites add column department text;
alter table invites add column desk_id text;
