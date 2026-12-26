import { ListStockEntriesController } from "./ListStockEntiriesController.js";
import { ListStockEntriesUseCase } from "./ListStockEntriesUseCase.js";
import { PrismaStockEntryRepository } from "../../repositories/implementations/prisma/stock-entry.repository.prisma.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const stockEntriesRepository: PrismaStockEntryRepository = new PrismaStockEntryRepository;
const listStockEntriesUseCase: ListStockEntriesUseCase = new ListStockEntriesUseCase(stockEntriesRepository)

const IListStockEntriesController: IController = new ListStockEntriesController(listStockEntriesUseCase);
const listStockEntriesController: RequestHandler = expressRouteAdapter(IListStockEntriesController);

export { listStockEntriesController }
