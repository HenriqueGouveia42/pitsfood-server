import * as z from "zod"
import { VALID_LETTERS } from "../../../functions/GenerateValidPhysicalBillCodes.js";

const billCodeRegex: RegExp = new RegExp(`^\\d{3}[${VALID_LETTERS}]$`, "i");

export const GetOpenBillByGtinCodeSchema = z.object({
    params: z.object({
        bill_code_gtin: z
        .string({ error: "Codigo da comanda precisa ser string" })
        .length(4, { error: "Codigo da comanda precisa ter exatamente 4 caracteres" })
        .regex(billCodeRegex, { error: "O código deve conter 3 números seguidos de uma letra verificadora válida" })
    }).strict()
})
