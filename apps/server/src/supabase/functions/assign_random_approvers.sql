CREATE OR REPLACE FUNCTION single_room.trigger_assign_approvers()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    approvers UUID[];
    approver_count INT;
    limit_count INT;
BEGIN
    -- Count how many approvers exist in the department
    SELECT COUNT(*) INTO approver_count
    FROM single_room.department_employees
    WHERE department_id = NEW.department_id
      AND 'Approver' = ANY(roles);

    -- If no approvers found, return without inserting
    IF approver_count < 1 THEN
        RETURN NEW;
    END IF;

    -- Determine how many approvers to assign: 3 if available, otherwise 1
    IF approver_count >= 3 THEN
        limit_count := 3;
    ELSE
        limit_count := 1;
    END IF;

    -- Get random approvers (up to 3 if available, otherwise 1)
    SELECT ARRAY(
        SELECT user_id
        FROM single_room.department_employees
        WHERE department_id = NEW.department_id
          AND 'Approver' = ANY(roles)
        ORDER BY RANDOM()
        LIMIT limit_count
    ) INTO approvers;

    -- Insert separate rows into decision_approvers table
    INSERT INTO single_room.decision_approvers (decision_id, approver_id)
    SELECT NEW.id, unnest(approvers);

    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER assign_approvers_on_insert
AFTER INSERT ON single_room.decisions
FOR EACH ROW
EXECUTE FUNCTION single_room.trigger_assign_approvers();