import { ForgotPasswordVerifyResetPasswordTokenController } from "./ForgotPasswordVerifyResetPasswordTokenController.js";
import { ForgotPasswordVerifyResetPasswordTokenUseCase } from "./ForgotPasswordVerifyResetPasswordTokenUseCase.js";

import { PrismaUserRepository } from "../../../repositories/implementations/prisma/user.repository.prisma.js";
import { PrismaResetPassword } from "../../../repositories/implementations/prisma/password.reset.repository.prisma.js";
import { BcryptjsHashedStringProvider } from "../../../../../shared/infra/providers/implementations/hashedStringProvider/BcryptjsHashedStringProvider.js";

import { UpdateForgottenPasswordAndConsumeTokenService } from "../../../services/uow/UpdateForgottenPasswordAndConsumeTokenService.js";

import { WhiteListViaAuthTokenVersionService, type IWhiteListViaAuthTokenVersionService } from "../../../services/WhiteListViaAuthTokenVersionService.js";
import { RedisCacheProvider } from "../../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";
import { PrismaUnitOfWork } from "../../../../../shared/infra/uow/implementations/PrismaUnitOfWork.js";
import type { IController } from "../../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const unitOfWork: PrismaUnitOfWork = new PrismaUnitOfWork();

const updateForgottenPasswordAndConsumeTokenService: UpdateForgottenPasswordAndConsumeTokenService = 
    new UpdateForgottenPasswordAndConsumeTokenService(
        unitOfWork
    )

const userRepository: PrismaUserRepository = new PrismaUserRepository();
const resetPasswordRepository: PrismaResetPassword = new PrismaResetPassword();
const hashedStringProvider: BcryptjsHashedStringProvider = new BcryptjsHashedStringProvider();
const cacheProvider: RedisCacheProvider = new RedisCacheProvider();
const whiteListCache: IWhiteListViaAuthTokenVersionService = new WhiteListViaAuthTokenVersionService(cacheProvider);

const forgotPasswordVerifyResetPasswordTokenUseCase: ForgotPasswordVerifyResetPasswordTokenUseCase = new ForgotPasswordVerifyResetPasswordTokenUseCase(
    userRepository,
    resetPasswordRepository,
    hashedStringProvider,
    updateForgottenPasswordAndConsumeTokenService,
    whiteListCache
);

const IForgotPasswordVerifyResetPasswordTokenController: IController = new ForgotPasswordVerifyResetPasswordTokenController(
    forgotPasswordVerifyResetPasswordTokenUseCase
);

const forgotPasswordVerifyResetPasswordTokenController: RequestHandler = expressRouteAdapter(IForgotPasswordVerifyResetPasswordTokenController)

export { forgotPasswordVerifyResetPasswordTokenController }