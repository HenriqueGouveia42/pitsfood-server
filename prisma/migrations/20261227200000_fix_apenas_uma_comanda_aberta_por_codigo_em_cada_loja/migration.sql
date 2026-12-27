-- Garante no máximo UMA comanda ABERTA por código em cada loja.
-- O WHERE permite reutilizar o cartão físico depois que a comanda é fechada ou cancelada.
--
-- ATENÇÃO: falha se já existirem comandas abertas duplicadas. Antes de aplicar, confira se esta consulta volta vazia:
--   SELECT store_id, bill_code_gtin, COUNT(*) FROM bills WHERE status = 'ABERTA' GROUP BY 1, 2 HAVING COUNT(*) > 1;

-- CreateIndex
CREATE UNIQUE INDEX "bills_uma_aberta_por_codigo_key" ON "bills"("store_id", "bill_code_gtin") WHERE "status" = 'ABERTA';
