import type { ColumnType } from "kysely";
import type { BaseTable } from "./database.type";
import type { ExtractInsertType } from "./extract-insert.type";

export type TransformTableToInsert<TTable extends BaseTable> = {
    [K in keyof TTable]:TTable[K] extends ColumnType<unknown, unknown, unknown> ? ExtractInsertType<TTable[K]> : TTable[K]
};
