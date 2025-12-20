-- Function to get user's departments (bypasses RLS to prevent recursion)
CREATE OR REPLACE FUNCTION single_room.get_user_departments(employee_id UUID)
RETURNS SETOF UUID
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    RETURN QUERY
    SELECT de.department_id 
    FROM single_room.department_employees de
    WHERE de.user_id = employee_id;
END;
$$;

-- Enable RLS on departments table
ALTER TABLE single_room.departments ENABLE ROW LEVEL SECURITY;

-- Enable RLS on department_employees table
ALTER TABLE single_room.department_employees ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Allow employees to see department data for departments they belong to
CREATE POLICY "Employees can view their departments"
ON single_room.departments
FOR SELECT
TO public
USING (
    id = ANY(single_room.get_user_departments(auth.uid()))
);

-- RLS Policy: Allow employees to see other employees in the same departments
CREATE POLICY "Employees can view colleagues in same departments"
ON single_room.department_employees
FOR SELECT
TO public
USING (
    department_id = ANY(single_room.get_user_departments(auth.uid()))
);

-- Function to validate if user belongs to department and has Initiator role (bypasses RLS)
CREATE OR REPLACE FUNCTION single_room.validate_user_department_with_role(
    user_uuid UUID,
    dept_id UUID,
    required_role TEXT
)
RETURNS BOOLEAN
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1
        FROM single_room.department_employees de
        WHERE de.user_id = user_uuid
          AND de.department_id = dept_id
          AND required_role = ANY(de.roles)
    );
END;
$$;

