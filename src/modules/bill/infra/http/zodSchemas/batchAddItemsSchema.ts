import { z } from "zod";
import { VALID_LETTERS } from "../../../functions/GenerateValidPhysicalBillCodes.js";

const billCodeRegex: RegExp = new RegExp(`^\\d{3}[${VALID_LETTERS}]$`);

const itemSchema = z.object({
    product_gtin: z
        .string({
            error: (issue) => issue.input === undefined ? "GTIN code é obrigatório" : "GTIN code precisa ser uma string"
        })
        .min(8, { error: "GTIN code precisa ter no minino 8 caracteres" }),

    quantity: z
        .number({
            error: (issue) => issue.input === undefined ? "Quantidade é obrigatória" : "quantity precisa ser um número"
        })
        .int({ error: "quantity precisa ser um número inteiro" })
        .min(1, { error: "quantity precisa ser no minimo 1" })
        .max(1000, { error: "quantity pode ser no maximo 1000" })

}).strict();

export const batchAddItemsSchema = z.object({
    body: z.object({
        bill_code_gtin: z
            .string({
                error: (issue) => issue.input === undefined ? "Codigo da comanda é obrigatório" : "Codigo da comanda precisa ser uma string"
            })
            .trim()
            .toUpperCase()
            .regex(billCodeRegex, {
                error: "O código deve conter 3 números seguidos de uma letra verificadora válida"
            }),

        products_gtins_quantities: z
            .array(itemSchema, {
                error: (issue) => issue.input === undefined ? "A lista de produtos é obrigatória" : "Itens em formato incorreto"
            })
            .min(1, { error: "A lista de itens nao pode estar vazia" })
    }).strict()
});