ALTER TABLE single_room.decisions
DROP COLUMN IF EXISTS reviewer_id;

ALTER TABLE single_room.decisions
ADD COLUMN reviewer_id UUID GENERATED ALWAYS AS (single_room.assign_random_reviewer(initiator_id)) STORED;

ALTER TABLE single_room.decisions
ADD CONSTRAINT fk_decisions_reviewer 
FOREIGN KEY (reviewer_id) 
REFERENCES auth.users(id);