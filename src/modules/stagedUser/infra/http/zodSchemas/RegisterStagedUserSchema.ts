import { z } from "zod";

// Mesmos limites da entidade StagedUser
export const registerStagedUserSchema = z.object({
    body: z.object({
        email: z
            .email({ error: "Informe um email válido" })
            .max(255, { error: "O email deve ter no máximo 255 caracteres" }),

        username: z
            .string({ error: "O nome é obrigatório e deve ser texto" })
            .trim()
            .min(3, { error: "O nome deve ter no mínimo 3 caracteres" })
            .max(50, { error: "O nome deve ter no máximo 50 caracteres" }),

        password: z
            .string({ error: "A senha é obrigatória e deve ser texto" })
            .min(6, { error: "A senha deve ter no mínimo 6 caracteres" }),

        // Com ou sem pontuação. Os dígitos verificadores são validados pela entidade StagedUser
        cpf_cnpj: z
            .string({ error: "O CPF/CNPJ é obrigatório e deve ser texto" })
            .trim()
            .min(11, { error: "O CPF/CNPJ deve ter no mínimo 11 caracteres" })
            .max(18, { error: "O CPF/CNPJ deve ter no máximo 18 caracteres" }),

        phone: z
            .string({ error: "O telefone deve ser texto" })
            .max(20, { error: "O telefone deve ter no máximo 20 caracteres" })
            .nullable()
            .default(null)
    })
    .strict()
});
