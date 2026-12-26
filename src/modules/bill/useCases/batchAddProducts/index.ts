import { PrismaUnitOfWork } from "../../../../shared/infra/uow/implementations/PrismaUnitOfWork.js";
import { RedisEventPublisher } from "../../../../shared/infra/providers/implementations/eventPublisher/RedisEventPublisher.js";
import { BatchAddItemsUseCase } from "./BatchAddItemsUseCase.js";
import { BatchAddItemsController } from "./BatchAddItemsController.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const prismaUnitOfWork: PrismaUnitOfWork = new PrismaUnitOfWork();
const eventPublisher: RedisEventPublisher = new RedisEventPublisher();

const batchAddItemsUseCase: BatchAddItemsUseCase = new BatchAddItemsUseCase(prismaUnitOfWork, eventPublisher);

const IBatchAddItemsController: IController = new BatchAddItemsController(batchAddItemsUseCase);

const batchAddItemsController: RequestHandler = expressRouteAdapter(IBatchAddItemsController)

export { batchAddItemsController };