import { UnauthorizeDeviceUseCase } from "./UnauthorizeDeviceUseCase.js";
import type { IAuthenticatedHttpRequest, IController, IHttpResponse } from "../../../../../shared/infra/http/protocols.js";

export class UnauthorizeDeviceController implements IController {

    constructor(
        private unauthorizeDeviceUseCase: UnauthorizeDeviceUseCase
    ){}

    handle = async(req: IAuthenticatedHttpRequest<unknown, { user_id_target: string, device_id: string }>): Promise<IHttpResponse> => {

        const store_id: string = req.user.store_id
        const user_id_trying_unauthorize_device = req.user.id
        const { user_id_target, device_id } = req.params!;

        await this.unauthorizeDeviceUseCase.execute({
            user_id_trying_unauthorize_device: user_id_trying_unauthorize_device,
            user_id_target: user_id_target,
            device_id: device_id,
            store_id: store_id
        })

        return {
            statusCode: 200,
            body: {
                message: "Dispositivo desautorizado com sucesso"
            }
        }

    }

}
