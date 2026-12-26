import type { LoginIntoStoreResult, LoginIntoStoreUseCase } from "./LoginIntoStoreUseCase.js";
import type { ICookieOptions, IController, IHttpResponse, ILobbyHttpRequest } from "../../../../shared/infra/http/protocols.js";

export class LoginIntoStoreController implements IController {

    constructor(
        private readonly loginIntoStoreUseCase: LoginIntoStoreUseCase,
        private readonly isCrossDomain: boolean
    ){}

    private getCookieOptions(maxAge: number): ICookieOptions {
        return {
            httpOnly: true,
            secure: this.isCrossDomain,
            sameSite: this.isCrossDomain ? 'none' : 'lax',
            maxAge,
            path: '/'
        };
    }

    handle = async (req: ILobbyHttpRequest<{ store_id_to_login: string }>): Promise<IHttpResponse> => {

        const { store_id_to_login } = req.body!;
        const isMobileClient: boolean = req.headers?.['x-client-type'] === 'mobile';

        const result: LoginIntoStoreResult = await this.loginIntoStoreUseCase.execute({
            user_id: req.user.id,
            store_id_to_login,
            token_version: req.user.token_version,
            current_store_id: req.user.store_id
        });

        // Já existe uma loja na sessão: limpa o cookie e avisa o front-end para refazer o login
        if (result.status === "CONFLICT_ALREADY_LOGGED_IN") {
            return {
                statusCode: 409,
                body: {
                    message: result.message,
                    action: "RELOGIN_REQUIRED"
                },
                cookies: [
                    {
                        name: 'token',
                        value: '',
                        options: this.getCookieOptions(0) // maxAge 0 deleta o cookie no navegador
                    }
                ]
            };
        }

        const { token, user } = result.data;

        const responsePayload: { message: string, user: typeof user, token?: string } = {
            message: "Usuario vinculado a loja com sucesso",
            user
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
