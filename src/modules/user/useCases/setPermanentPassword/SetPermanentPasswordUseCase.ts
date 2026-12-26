import type { IUserRepository } from "../../repositories/interfaces/user.repository.interface.js";
import { User } from "../../entities/user.js";
import { AppError } from "../../../../shared/errors/AppError.js";

import type { ITokenProvider } from "../../providers/interfaces/token.provider.interface.js";
import type { ICacheProvider } from "../../../../shared/providers/interfaces/cacheProvider/ICacheProvider.js";
import type { IHashedStringProvider } from "../../../../shared/providers/interfaces/hashedStringProvider/IHashedStringProvider.js";
import { CacheKeys } from "../../../../shared/constants/cache-keys.js";

interface IsetPermanentPasswordRequest {
    current_password: string,
    new_password: string,
    userId: string,
    current_store_id: string
}

interface IsetPermanentPasswordResponse {
    token: string;
}

export class SetPermanentPasswordUseCase {

    constructor(
        private userRepository: IUserRepository,
        private tokenProvider: ITokenProvider,
        private cacheProvider: ICacheProvider,
        private hashedStringProvider: IHashedStringProvider
    ){}

    public async execute ({ current_password, new_password, userId, current_store_id }: IsetPermanentPasswordRequest): Promise<IsetPermanentPasswordResponse> {

        const user: User | null = await this.userRepository.findSavedUserById(userId);
        if (!user) throw new AppError("Usuario nao encontrado", 404, "USER_NOT_FOUND");

        if (current_password === new_password) throw new AppError("A nova senha deve ser diferente da atual", 400, "PASSWORDS_MUST_BE_DIFFERENT");

        const passwordMatch: boolean = await this.hashedStringProvider.compare(current_password, user.passwordHash);
        if (!passwordMatch) throw new AppError("Senha atual incorreta", 401, "INVALID_CREDENTIALS");

        const hashedPassword: string = await this.hashedStringProvider.hashString(new_password);

        const updatedUser: User = user
            .setNewPassword(hashedPassword)
            .setMustChangePasswordToFalse();

        //persiste no banco
        await this.userRepository.updateSavedUser(updatedUser);

        //gera nova versão: o token antigo passa a ser barrado pelo 'authMiddleware'
        const tokenNewVersion: number = Date.now();

        await this.cacheProvider.save(
            CacheKeys.User.TOKEN_VERSION(updatedUser.id),
            tokenNewVersion.toString(),
            86400 //1 dia
        );

        const newToken: string = this.tokenProvider.generateToken(
            updatedUser.id,
            updatedUser.role,
            current_store_id, //mantém a loja da sessão atual (o dono não tem storeId no banco)
            updatedUser.mustChangePassword, //false, definido acima
            tokenNewVersion, //versão sincronizada com o redis
            updatedUser.paying_user
        );

        return { token: newToken };
    }
}