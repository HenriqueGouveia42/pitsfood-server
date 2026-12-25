import { RegisterEmployeeUseCase } from "./RegisterEmployeeUseCase.js";
import type { RegisterEmployeeUseCaseResponse } from "./RegisterEmployeeUseCase.js"
import { UserRole } from "../../entities/user.js";
import type { IAuthenticatedHttpRequest, IController, IHttpRequest, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

interface RegisterEmployeeControllerRequest{
    name: string,
    role: UserRole,
    plain_text_password: string,
    email: string,
    store_id: string | null,
    cpf_cnpj: string | null | undefined,
    phone: string | null
}

export class RegisterEmployeeController implements IController {

    constructor(
        private createUserUseCase: RegisterEmployeeUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest): Promise<IHttpResponse> => {

      
        const { name, role, plain_text_password, email, cpf_cnpj, phone }: RegisterEmployeeControllerRequest  = req.body;

        const userId = req.user.id;
        const store_id = req.user.store_id;
        
    
        const userData: RegisterEmployeeUseCaseResponse = await this.createUserUseCase.execute({name, role, plain_text_password, email, userId, cpf_cnpj, phone, target_store_id: store_id});

        return {
            statusCode: 200,
            body: userData
        }

    }
}