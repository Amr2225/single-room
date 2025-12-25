CREATE OR REPLACE VIEW single_room.DecisionData AS
SELECT 
    d.id,
    d.initiator_id,
    CONCAT(initiator.first_name, ' ', initiator.last_name) AS initiator_name,
    d.reviewer_id,
    CONCAT(reviewer.first_name, ' ', reviewer.last_name) AS reviewer_name,
    d.decision,
    d.description,
    d.created_at,
    d.updated_at,
    d.status,
    d.is_final,
    COALESCE(
        (
            SELECT jsonb_agg(
                jsonb_build_object(
                    'id', da.approver_id,
                    'name', CONCAT(approver.first_name, ' ', approver.last_name),
                    'status', da.status,
                    'decision_id', da.decision_id
                )
            )
            FROM single_room.decision_approvers da
            LEFT JOIN single_room.users_with_roles_view approver ON approver.id = da.approver_id
            WHERE da.decision_id = d.id
        ),
        '[]'::jsonb
    ) AS approvers
FROM single_room.decisions d
LEFT JOIN single_room.users_with_roles_view initiator ON initiator.id = d.initiator_id
LEFT JOIN single_room.users_with_roles_view reviewer ON reviewer.id = d.reviewer_id;

