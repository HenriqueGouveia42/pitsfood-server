import { GetSubscriptionDataController } from "./GetSubscriptionDataController.js";
import { GetSubscriptionDataUseCase } from "./GetSubscriptionDataUseCase.js";

import { PrismaStoreRepository } from "../../repositories/implementations/prisma/store.repository.prisma.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";

const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();

const getSubscriptionDataUseCase: GetSubscriptionDataUseCase = new GetSubscriptionDataUseCase(storeRepository);

const IGetSubscriptionDataController: IController =
    new GetSubscriptionDataController(getSubscriptionDataUseCase);

const getSubscriptionDataController: RequestHandler = expressRouteAdapter(IGetSubscriptionDataController)

export { getSubscriptionDataController }