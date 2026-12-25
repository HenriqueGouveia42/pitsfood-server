import { z } from "zod";
import { VALID_LETTERS } from "../../../functions/GenerateValidPhysicalBillCodes.js";

const billCodeRegex: RegExp = new RegExp(`^\\d{3}[${VALID_LETTERS}]$`);

export const GetOpenBillByGtinCodeSchema = z.object({
    params: z.object({
        bill_code_gtin: z
            .string({ error: "O código da comanda é obrigatório" })
            .trim()
            .toUpperCase()
            .regex(billCodeRegex, {
                error: "O código deve conter 3 números seguidos de uma letra verificadora válida"
            })
    })
    .strict()
});
