import type { CreateStoreUseCase } from "./CreateStoreUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export type CreateStoreControllerInputDTO = {
    name: string;
    cnpj: string | null;
    affiliate_id?: string | null;
}

export class CreateStoreController implements IController {
    constructor(
        private createStoreUseCase: CreateStoreUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest<CreateStoreControllerInputDTO>): Promise<IHttpResponse> => {

        const { name, cnpj, affiliate_id } = req.body!;
        const owner_id: string = req.user.id;

        await this.createStoreUseCase.execute({
            name,
            cnpj,
            owner_id,
            affiliate_id: affiliate_id ?? null
        });

        return {
            statusCode: 201,
            body: {
                message: "Loja criada com sucesso"
            }
        }
    }
}
