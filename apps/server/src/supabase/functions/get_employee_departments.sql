CREATE OR REPLACE FUNCTION single_room.get_employee_departments(employee_id UUID) RETURNS SETOF UUID
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT user_id FROM single_room.department_employees WHERE user_id = employee_id;
END;
$$;