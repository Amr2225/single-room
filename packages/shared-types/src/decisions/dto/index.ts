import { z } from "zod";

export const CreateDecisionSchema = z.object({
    decision: z.string({ message: 'Description is required' }),
    description: z.string({ message: 'Description must be a string' }).max(100, { message: 'Description must be less than 100 characters long' }),
    department_id: z.string({ message: 'Department ID is required' }),
}).strict()

export type ICreateDecisionDto = z.infer<typeof CreateDecisionSchema>