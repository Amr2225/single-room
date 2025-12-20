CREATE OR REPLACE FUNCTION single_room.assign_department_id(initiator_id UUID)
RETURNS UUID
LANGUAGE plpgsql
STABLE
AS $$
BEGIN
    RETURN (SELECT department_id FROM single_room.department_employees WHERE user_id = employee_id);
END;
$$;