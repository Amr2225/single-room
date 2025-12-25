import { ICreateDecisionDto, IDecision } from "@repo/shared-types";

export const getDecisions = async () => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/v1/decisions`);
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}

export const createDecision = async (decision: ICreateDecisionDto) => {
    console.log("createDecision decision", decision);
    const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/v1/decisions/create`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(decision),
        credentials: 'include',
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message);
    }
    return data;
}

export const getSingleDecision = async (id: string): Promise<IDecision> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/v1/decisions/${id}`);
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message);
    }
    return data;
}