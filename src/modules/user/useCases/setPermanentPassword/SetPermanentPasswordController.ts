import { SetPermanentPasswordUseCase } from "./SetPermanentPasswordUseCase.js"
import type { IAuthenticatedHttpRequest, IController, ICookieOptions, IHttpResponse } from "../../../../shared/infra/http/protocols.js";

export type SetPermanentPasswordControllerInputDTO = {
    current_password: string,
    new_password: string
}

export class SetPermanentPasswordController implements IController {

    constructor(
        private setPermanentPasswordUseCase: SetPermanentPasswordUseCase
    ){}

    
    private getCookieOptions(maxAge: number): ICookieOptions {
        const isCrossDomain: boolean =
            process.env.NODE_ENV === 'production' ||
            process.env.USING_TUNNEL === 'true';

        return {
            httpOnly: true,
            secure: isCrossDomain,
            sameSite: isCrossDomain ? 'none' : 'lax',
            maxAge,
            path: '/'
        };
    }

    public handle = async (req: IAuthenticatedHttpRequest<SetPermanentPasswordControllerInputDTO>): Promise<IHttpResponse> => {

        const { current_password, new_password } = req.body!;
        const isMobileClient: boolean = req.headers?.['x-client-type'] === 'mobile';

        const { token } = await this.setPermanentPasswordUseCase.execute({
            current_password,
            new_password,
            userId: req.user.id,
            current_store_id: req.user.store_id
        });

        const responsePayload: { message: string, token?: string } = {
            message: "Senha alterada com sucesso. Sua sessão foi renovada."
        };

        // O mobile não usa cookie httpOnly, então recebe o token no corpo
        if (isMobileClient) {
            responsePayload.token = token;
        }

        return {
            statusCode: 200,
            body: responsePayload,
            cookies: [
                {
                    name: 'token',
                    value: token,
                    options: this.getCookieOptions(1000 * 60 * 60 * 24) // 1 dia
                }
            ]
        };
    }
}