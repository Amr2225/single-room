create policy "Enable insert for initiators in their own department"
on "single_room"."decisions"
as PERMISSIVE
for INSERT
to public
with check (
    (select auth.uid()) = user_id
    AND single_room.validate_user_department_with_role(
        auth.uid(),
        department_id,
        'Initiator'
    )
);