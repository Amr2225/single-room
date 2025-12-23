create or replace view single_room.users_with_roles_view as
select
  u.id,
  u.email,
  u.created_at,
  u.updated_at,
  u.last_sign_in_at,
  u.raw_user_meta_data ->> 'first_name'::text as first_name,
  u.raw_user_meta_data ->> 'last_name'::text as last_name,
  (
    select
      jsonb_agg(
        jsonb_build_object(
          'department_id',
          de.department_id,
          'department_name',
          d.name,
          'roles_in_department',
          de.roles
        )
      ) as jsonb_agg
    from
      single_room.department_employees de
      left join single_room.department d on d.id = de.department_id
    where
      de.user_id = u.id
  ) as department_metadata,
  "substring" (u.raw_user_meta_data->>'role', 'single_room\.(.+)'::text) as user_role,
  u.raw_user_meta_data->>'role' as full_role
from
  users u
where
  u.raw_user_meta_data->>'role' ~~ 'single_room.%'::text;