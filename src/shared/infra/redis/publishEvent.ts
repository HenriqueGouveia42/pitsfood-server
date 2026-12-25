import { redisPublisher } from "./index.js";

/*
    Publica um evento no Redis Pub/Sub SEM bloquear quem chamou.

    O evento é apenas um aviso para as telas se atualizarem. Quando ele é disparado, os dados já foram gravados no banco,
    então uma falha ou demora do Redis não pode travar nem derrubar a resposta da requisição: só registramos no log.
*/
export function publishEvent(channel: string, payload: object): void {
    redisPublisher.publish(channel, JSON.stringify(payload)).catch((error: unknown) => {
        console.error(`Falha ao publicar evento no canal '${channel}':`, error);
    });
}
