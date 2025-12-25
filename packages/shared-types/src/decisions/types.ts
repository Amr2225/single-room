export interface IDecision {
    id: string;
    initiator_id: string;
    initiator_name: string;

    reviewer_id: string;
    reviewer_name: string;

    approvers: IApprover[];

    decision: string;
    description: string | null;
    status: DecisionStatus;


    created_at: string;
    updated_at: string;
    is_final: boolean;
}


export interface IApprover {
    id: string;
    name: string;
    approval_status: ApproverStatus;
    decision_id: string;
}

export type DecisionStatus = "Pending" | "Approved" | "Rejected" | "Cancelled";
export type ApproverStatus = "Pending" | "Approved" | "Rejected";