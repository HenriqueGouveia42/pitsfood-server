import { ListMyStoresController } from "./ListMyStoresController.js";
import { ListMyStoresUseCase } from "./ListMyStoresUseCase.js";
import { PrismaStoreRepository } from "../../repositories/implementations/prisma/store.repository.prisma.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const storeRepository: PrismaStoreRepository = new PrismaStoreRepository();

const listMyStoresUseCase: ListMyStoresUseCase = new ListMyStoresUseCase(storeRepository);

const IListMyStoresController: IController = new ListMyStoresController(listMyStoresUseCase);
const listMyStoresController: RequestHandler = expressRouteAdapter(IListMyStoresController);

export { listMyStoresController }