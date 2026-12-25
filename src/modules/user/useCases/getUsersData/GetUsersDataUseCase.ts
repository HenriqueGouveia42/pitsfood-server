import { CacheKeys } from "../../../../shared/constants/cache-keys.js";
import type { ICacheProvider } from "../../../../shared/providers/interfaces/cacheProvider/ICacheProvider.js";
import { User } from "../../entities/user.js";
import type { IUserRepository } from "../../repositories/interfaces/user.repository.interface.js";
import type { AuthorizedDeviceProps } from "../../entities/user.js";

export interface GetUsersDataUseCaseOutputDTO {
    name: string;
    user_id: string;
    role: string;
    active: boolean;
    email: string;
    cpf_cnpj: string | null,
    phone: string | null,
    authorized_devices: AuthorizedDeviceProps[]
}

export class GetUsersDataUseCase {

    constructor(
        private userRepository: IUserRepository,
        private cacheProvider: ICacheProvider
    ){}

    async execute(store_id: string, active?: string): Promise<GetUsersDataUseCaseOutputDTO[]> {

        // O cache guarda sempre a lista completa; o filtro é aplicado em memória
        const cacheKey: string = CacheKeys.User.USERS_DATA(store_id);

        let usersData: GetUsersDataUseCaseOutputDTO[] | null =
            await this.cacheProvider.get<GetUsersDataUseCaseOutputDTO[]>(cacheKey);

        //CACHE MISS
        if (!usersData) {
            const users: User[] = await this.userRepository.listAllSavedUsers(store_id);

            usersData = users.map((user) => ({
                name: user.username,
                user_id: user.id,
                role: user.role,
                active: user.active,
                email: user.email,
                cpf_cnpj: user.cpf_cnpj,
                phone: user.phone ? user.phone : null,
                authorized_devices: user.authorized_devices ? user.authorized_devices : []
            }));

            await this.cacheProvider.save(cacheKey, usersData, 86400);
        }

        if (active === undefined) return usersData;

        const active_filter: boolean = active === 'true';
        return usersData.filter((user) => user.active === active_filter);
    }
}