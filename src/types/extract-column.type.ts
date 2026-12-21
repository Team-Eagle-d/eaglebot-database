import type { ColumnType } from "kysely";

export type ExtractColumnType<TColumn extends ColumnType<unknown, unknown, unknown>> = TColumn extends ColumnType<infer TData, unknown, unknown> ? TData : never;
