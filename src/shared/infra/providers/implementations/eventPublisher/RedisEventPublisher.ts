import { redisPublisher } from "../../../redis/index.js";
import type { IEventPublisher } from "../../../../providers/interfaces/eventPublisher/IEventPublisher.js";

// Publica no Redis Pub/Sub sem esperar a resposta: se o Redis falhar ou demorar, só registramos no log
export class RedisEventPublisher implements IEventPublisher {

    public publish(channel: string, payload: object): void {
        redisPublisher.publish(channel, JSON.stringify(payload)).catch((error: unknown) => {
            console.error(`Falha ao publicar evento no canal '${channel}':`, error);
        });
    }
}
