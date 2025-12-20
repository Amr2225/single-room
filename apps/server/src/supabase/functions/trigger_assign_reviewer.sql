-- Trigger function that directly calls assign_random_reviewer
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

