-- Trigger function that updates isFinal in decisions table when approvers approve
CREATE OR REPLACE FUNCTION single_room.update_is_final_on_approval()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    v_approval_percentage NUMERIC;
    v_is_final BOOLEAN;
BEGIN
    -- Calculate approval percentage for this decision
    SELECT 
        COUNT(*) FILTER ((WHERE decision = 'Approved')  / NULLIF(COUNT(*), 0) * 100)
    INTO v_approval_percentage
    FROM single_room.decision_approvers
    WHERE decision_id = COALESCE(NEW.decision_id, OLD.decision_id);

    -- Determine if final (>= 50% approved)
    v_is_final := COALESCE(v_approval_percentage, 0) >= 50;

    -- Update the decisions table
    UPDATE single_room.decisions
    SET is_final = v_is_final
    WHERE id = COALESCE(NEW.decision_id, OLD.decision_id);

    RETURN COALESCE(NEW, OLD);
END;
$$;

-- Trigger that fires when an approver approves (INSERT or UPDATE on decision_approvers)
CREATE TRIGGER single_room.update_is_final_on_approval_trigger
AFTER INSERT OR UPDATE ON single_room.decision_approvers
FOR EACH ROW
WHEN (NEW.decision = 'Approved' OR NEW.decision = 'Rejected')
EXECUTE FUNCTION update_is_final_on_approval();

-- Prevent manual updates to isFinal column (make it readonly)
CREATE OR REPLACE FUNCTION prevent_is_final_manual_update()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    -- If user tries to change isFinal, recalculate and set the correct value
    IF OLD.isFinal IS DISTINCT FROM NEW.isFinal THEN
        -- Recalculate based on current approvals
        NEW.isFinal := (
            SELECT 
                COUNT(*) FILTER (WHERE approved = true) * 100.0 / NULLIF(COUNT(*), 0) >= 50
            FROM single_room.decision_approvers
            WHERE decision_id = NEW.id
        );
    END IF;
    RETURN NEW;
END;
$$;

CREATE TRIGGER prevent_is_final_manual_update_trigger
BEFORE UPDATE ON single_room.decisions
FOR EACH ROW
WHEN (OLD.isFinal IS DISTINCT FROM NEW.isFinal)
EXECUTE FUNCTION prevent_is_final_manual_update(); 