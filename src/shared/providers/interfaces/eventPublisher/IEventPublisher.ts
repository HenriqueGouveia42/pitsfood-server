/*
    Avisa as telas de que algo mudou.

    Contrato: 'publish' não bloqueia nem lança erro. O evento só é disparado depois de os dados serem gravados,
    então uma falha no aviso não pode derrubar a operação de quem chamou. Cada implementação trata a própria falha.
*/
export interface IEventPublisher {
    publish(channel: string, payload: object): void;
}
