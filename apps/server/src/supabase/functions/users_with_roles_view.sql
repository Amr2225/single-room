-- View to extract single_room users with simplified role names
CREATE VIEW single_room.users_with_roles_view
WITH (security_invoker = false)  -- Use SECURITY DEFINER behavior
AS
SELECT 
    u.id,
    u.email,
    u.created_at,
    u.updated_at,
    u.last_sign_in_at,
    u.raw_user_meta_data ->> 'first_name' AS first_name,
    u.raw_user_meta_data ->> 'last_name' AS last_name,
    -- Aggregate department data into JSONB array
    (
        SELECT jsonb_agg(
            jsonb_build_object(
                'department_id', de.department_id,
                'department_name', d.name,
                'roles_in_department', de.roles
            )
        )
        FROM single_room.department_employees de
        LEFT JOIN single_room.departments d ON d.id = de.department_id
        WHERE de.user_id = u.id
    ) AS department_metadata,
    -- Extract role after 'single_room.' prefix
    SUBSTRING(u.role FROM 'single_room\.(.+)') AS user_role,
    u.role AS full_role  -- Keep original for reference
FROM auth.users u
WHERE u.role LIKE 'single_room.%';

-- Enable RLS on the view
ALTER VIEW single_room.users_with_roles SET (security_barrier = true);

-- Note: Views don't directly support RLS policies in the same way as tables.
-- You have two options:

-- Option 1: Create a SECURITY DEFINER function that wraps the view
CREATE OR REPLACE FUNCTION single_room.get_users_with_roles()
RETURNS TABLE (
    id UUID,
    email TEXT,
    created_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ,
    user_role TEXT,
    full_role TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        u.id,
        u.email,
        u.created_at,
        u.updated_at,
        SUBSTRING(u.role FROM 'single_room\.(.+)') AS user_role,
        u.role AS full_role
    FROM auth.users u
    WHERE u.role LIKE 'single_room.%'
    -- Add your RLS logic here, e.g.:
    -- AND u.id IN (SELECT user_id FROM single_room.department_employees WHERE ...)
    ;
END;
$$;

-- Option 2: Create a table with RLS instead of a view
-- This gives you full RLS control but requires syncing data

