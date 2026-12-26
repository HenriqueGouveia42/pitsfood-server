import type { UserRole } from "../../../modules/user/entities/user.js";

export interface ICookieOptions {
    maxAge?: number;
    httpOnly?: boolean;
    secure?: boolean;
    sameSite?: 'lax' | 'strict' | 'none';
    path?: string;
}

export interface ICookie {
    name: string;
    value: string;
    options?: ICookieOptions;
}

// Arquivo recebido por upload, sem depender do tipo do multer
export interface IUploadedFile {
    buffer: Buffer;
    mimetype: string;
}

// Body, Params e Query são 'unknown' por padrão, para o TS recusar o uso de um campo não declarado.
// Os tipos descrevem o que o schema Zod da rota garante: sem 'schema' na rota, nada é validado em execução.
export interface IHttpRequest<B = unknown, P = unknown, Q = unknown> {
    body: B;
    params: P;
    query: Q;
    headers?: Record<string, string | string[] | undefined>;
    
    user?: {
        id: string;
        role: UserRole;
        store_id: string | null; // null = "Token do Lobby": o dono logou, mas ainda não escolheu a loja
        must_change_password: boolean;
        is_paying_user: boolean;
        token_version: number;
    };
    
    preAuthUserId?: string;

    file?: IUploadedFile;
}

// Para controllers protegidos em que o gate garante a loja (REQUIRE_STORE e REQUIRE_ACTIVE_SUBSCRIPTION)
export interface IAuthenticatedHttpRequest<B = unknown, P = unknown, Q = unknown> extends IHttpRequest<B, P, Q> {
    user: { // AQUI O USER É OBRIGATORIO
        id: string;
        role: UserRole;
        store_id: string;
        must_change_password: boolean;
        is_paying_user: boolean;
        token_version: number;
    };
}

// Para controllers protegidos em que a loja pode ainda não ter sido escolhida
// (REQUIRE_AUTH e REQUIRE_AUTH_AUTHORIZED_DEVICE, como LoginIntoStoreController)
export interface ILobbyHttpRequest<B = unknown, P = unknown, Q = unknown> extends IHttpRequest<B, P, Q> {
    user: NonNullable<IHttpRequest['user']>; // user obrigatório, mas store_id pode ser null
}

// Para controllers protegidos que recebem um arquivo (a rota precisa do multer + ensureFileUploadedMiddleware)
export interface IAuthenticatedFileHttpRequest<B = unknown, P = unknown, Q = unknown> extends IAuthenticatedHttpRequest<B, P, Q> {
    file: IUploadedFile; // AQUI O FILE É OBRIGATORIO
}

// Para o fluxo de 2FA, Controller de selecao de loja, etc (como ConfirmDeviceController)
export interface IPreAuthHttpRequest<B = unknown, P = unknown, Q = unknown> extends IHttpRequest<B, P, Q> {
    preAuthUserId: string;
}

// Para forçar um Body específico 
export interface IValidatedHttpRequest<B, P = unknown, Q = unknown> extends IHttpRequest<B, P, Q> {
    body: B; // Body obrigatório e tipado
}


export interface IHttpResponse {
    statusCode: number;
    body: any;
    cookies?: ICookie[];
}

export interface IController {
    // A interface do controller base continua recebendo a interface mais ampla, 
    // permitindo que cada Controller específico estreite o tipo localmente no seu 'handle'
    handle(req: IHttpRequest): Promise<IHttpResponse>;
}