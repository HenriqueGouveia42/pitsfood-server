import { FetchSalesSummaryByPeriodController } from "./FetchSalesSummaryByPeriodController.js";
import { FetchSalesSummaryByPeriodUseCase } from "./FetchSalesSummaryByPeriodUseCase.js";
import { RedisCacheProvider } from "../../../../shared/infra/providers/implementations/cacheProvider/RedisCacheProvider.js";
import { BullMQQueueProvider } from "../../../../shared/infra/providers/implementations/queueProvider/BullMQQueueProvider.js";
import type { IController } from "../../../../shared/infra/http/protocols.js";
import type { RequestHandler } from "express";
import { expressRouteAdapter } from "../../../../shared/infra/http/adapters/expressRouteAdapter.js";

const redisCacheProvider: RedisCacheProvider = new RedisCacheProvider();
const bullMqqProvider: BullMQQueueProvider = new BullMQQueueProvider();

const fetchSalesSummaryByPeriodUseCase: FetchSalesSummaryByPeriodUseCase
    = new FetchSalesSummaryByPeriodUseCase(
        redisCacheProvider,
        bullMqqProvider
    )
;
const IFetchSalesSummaryByPeriodController: IController 
    = new FetchSalesSummaryByPeriodController(
        fetchSalesSummaryByPeriodUseCase
);

const fetchSalesSummaryByPeriodController: RequestHandler = expressRouteAdapter(IFetchSalesSummaryByPeriodController);

export { fetchSalesSummaryByPeriodController }