import { GetPhysicalBIllCodesController } from "./GetPhysicalBIllCodesController.js";
import { GetPhysicalBIllCodesUseCase } from "./GetPhysicalBIllCodesUseCase.js";
import { PrismaBillRepository } from "../../repositories/implementations/prisma/bill.repository.prisma.js";
import { RedisCacheProvider } from "../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";
import { PrismaPhysicalBillRepository } from "../../repositories/implementations/prisma/physicallBill.repository.prisma.js";

const physicalBillRepository: PrismaPhysicalBillRepository = new PrismaPhysicalBillRepository()
const redisProvider: RedisCacheProvider = new RedisCacheProvider();

const getPhysicalBIllCodesUseCase: GetPhysicalBIllCodesUseCase = new GetPhysicalBIllCodesUseCase(physicalBillRepository, redisProvider);

const IGetPhysicalBIllCodesController: IController = new GetPhysicalBIllCodesController(getPhysicalBIllCodesUseCase);

const getPhysicalBIllCodesController: RequestHandler = expressRouteAdapter(IGetPhysicalBIllCodesController)

export { getPhysicalBIllCodesController }