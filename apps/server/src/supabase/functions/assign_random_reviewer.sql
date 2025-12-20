-- Function to assign a random reviewer from the same department as the decision owner
-- This function finds users in the department_employees table who have the "user" role
-- and returns a random user_id to be used as a reviewer

CREATE OR REPLACE FUNCTION single_room.assign_random_reviewer(owner_id UUID)
RETURNS UUID
LANGUAGE plpgsql
STABLE
AS $$
DECLARE
    reviewer_user_id UUID;
    owner_department_id UUID;
BEGIN
    -- Get the department_id of the owner from department_employees
    SELECT department_id INTO owner_department_id
    FROM single_room.department_employees
    WHERE user_id = owner_id
    LIMIT 1;

    -- If owner is not found in department_employees, return NULL
    IF owner_department_id IS NULL THEN
        RETURN NULL;
    END IF;

    -- Find a random user from the same department who has "Reviewer" in their roles array
    -- The roles column is an array, so we check if 'user' is contained in the array
    SELECT user_id INTO reviewer_user_id
    FROM single_room.department_employees
    WHERE department_id = owner_department_id
      AND user_id != owner_id  -- Exclude the owner themselves
      AND 'Reviewer' = ANY(roles)  -- Check if 'Reviewer' is in the roles array
    ORDER BY RANDOM()
    LIMIT 1;

    -- Return the reviewer user_id (or NULL if no suitable reviewer found)
    RETURN reviewer_user_id;
END;
$$;

-- Trigger function to assign reviewer on insert
CREATE OR REPLACE FUNCTION single_room.trigger_assign_reviewer()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.reviewer_id := single_room.assign_random_reviewer(NEW.initiator_id);
    RETURN NEW;
END;
$$;

-- Create the trigger that fires before insert
CREATE OR REPLACE TRIGGER assign_reviewer_on_insert
BEFORE INSERT ON single_room.decisions
FOR EACH ROW
EXECUTE FUNCTION single_room.trigger_assign_reviewer();
