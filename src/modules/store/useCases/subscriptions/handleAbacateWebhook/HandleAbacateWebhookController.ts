import type { HandleAbacateWebhookUseCase, IWebhookRequest } from "./HandleAbacateWebhookUseCase.js";
import type { IController, IHttpRequest, IHttpResponse } from "../../../../../shared/infra/http/protocols.js";

/*
    Exemplo do Novo Payload de Webhook da v2 (transparent.completed):
   {
  "event": "transparent.completed",
  "apiVersion": 2,
  "devMode": true,
  "data": {
    "transparent": {
      "id": "pix_char_wrq3UMAU0CWGYmH5ngyjpMjc",
      "externalId": null,
      "amount": 13900,
      "paidAmount": null,
      "platformFee": 80,
      "status": "PAID",
      "items": [],
      "methods": [],
      "frequency": "ONE_TIME",
      "coupons": [],
      "devMode": true,
      "customerId": "cust_0EP5gUXkM0TmQeCq1d5gLG2J",
      "createdAt": "2026-06-15T11:41:14.781Z",
      "updatedAt": "2026-06-15T11:41:23.828Z",
      "receiptUrl": null,
      "metadata": {
        "internal_invoice_id": "292a7a10-de81-486e-a452-a88fa2703cad"
      }
    },
    "customer": {
      "id": "cust_0EP5gUXkM0TmQeCq1d5gLG2J",
      "name": "Henrique Gouveia",
      "email": "henriquesgo42@gmail.com",
      "taxId": "119.***.624-**"
    },
    "payerInformation": {
      "method": "PIX",
      "utms": {
        "source": null,
        "medium": null,
        "campaign": null,
        "term": null,
        "content": null
      },
      "PIX": {
        "name": "Henrique Gouveia",
        "taxId": "119.***.624-**",
        "isSameAsCustomer": true
      }
    }
  }
}
*/

export class HandleAbacateWebhookController implements IController {
    
    constructor(
        private useCase: HandleAbacateWebhookUseCase
    ) {}

    handle = async (req: IHttpRequest<IWebhookRequest>): Promise<IHttpResponse> => {

        const { event, data } = req.body!;

        await this.useCase.execute({
            event,
            data
        });

        // A AbacatePay exige um status 2xx rápido para não reenviar o evento (Backoff). O corpo é ignorado
        return {
            statusCode: 200,
            body: {
                ok: true
            }
        }
    }
}
