import { z } from "zod";
import { SubscriptionPlan } from "../../../entities/store.enums.js";

export const generateFirstSubscriptionPixSchema = z.object({
    body: z.object({
        // NONE é o estado de "sem plano", e não um plano que se possa contratar
        plan: z
            .enum(SubscriptionPlan, { error: "Plano inválido" })
            .exclude(["NONE"], { error: "Plano inválido" })
    })
    .strict()
});
