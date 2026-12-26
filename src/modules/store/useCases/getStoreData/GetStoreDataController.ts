import type { GetStoreDataUseCase } from "./GetStoreDataUseCase.js";
import type { IGetStoreDataUseCaseResponse } from "./GetStoreDataUseCase.js"
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export class GetStoreDataController implements IController {
    constructor(
        private getStoreDataUseCase: GetStoreDataUseCase
    ){}

    handle = async (req: IAuthenticatedHttpRequest): Promise<IHttpResponse> => {
        
        const store_id: string = req.user.store_id;
        const user_id: string = req.user.id;
            
        const storeData: IGetStoreDataUseCaseResponse  = await this.getStoreDataUseCase.execute({store_id, user_id});

        return {
            statusCode: 200,
            body: storeData
        }

    }
}