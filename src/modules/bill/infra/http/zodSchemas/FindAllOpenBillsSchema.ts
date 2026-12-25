import { z } from "zod";

export const findAllOpenBillsSchema = z.object({
    query: z.object({}).strict()
});
