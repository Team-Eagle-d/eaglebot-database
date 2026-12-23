import type { ColumnType } from "kysely";
import type { BaseTable } from "./database.type";
import type { ExtractColumnType } from "./extract-column.type";

export type TransformTableToObject<TTable extends BaseTable> = {
    [K in keyof TTable]:TTable[K] extends ColumnType<unknown, unknown, unknown> ? ExtractColumnType<TTable[K]> : TTable[K]
};
