import type { ColumnType } from "kysely";

export type ExtractInsertType<TColumn extends ColumnType<unknown, unknown, unknown>> = TColumn extends ColumnType<unknown, infer TInsert, unknown> ? TInsert : never;
