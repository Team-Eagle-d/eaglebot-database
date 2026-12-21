import type { InsertObject, SelectExpression, TableExpressionOrList, UpdateObject } from "kysely";
import type { Database, ServerTable } from "../types/database.type";
import { BaseRepository } from "./base.repository";
import type { TransformTableToObject } from "../types/transform-table-to-object.type";

export class ServerRepository extends BaseRepository<Database, ServerTable, "server"> {
    private readonly __table = "server" satisfies TableExpressionOrList<Database, never>;

    // helpers
    private __getInsertQuery(insertValues:InsertObject<Database, typeof this.__table>[]) {
        return this._client.insertInto(this.__table)
            .values(insertValues);
    }

    private __getUpdateQuery(id:bigint, updateValue:UpdateObject<Database, typeof this.__table, typeof this.__table>) {
        return this._client.updateTable(this.__table)
            .set(updateValue)
            .where("server.discordServerId", "=", id);
    }

    private __getDeleteQuery(id:bigint) {
        return this._client.deleteFrom(this.__table)
            .where("server.discordServerId", "=", id);
    }

    // implemented methods
    override async getOne([id]:[bigint]) {
        return this._client.selectFrom(this.__table)
            .selectAll()
            .where("server.discordServerId", "=", id)
            .executeTakeFirst();
    }

    override async getOneOrThrow([id]:[bigint]) {
        return this._client.selectFrom(this.__table)
            .selectAll()
            .where("server.discordServerId", "=", id)
            .executeTakeFirstOrThrow();
    }

    override async getAll() {
        return this._client.selectFrom(this.__table)
            .selectAll()
            .execute();
    }

    override async create(insertValues:InsertObject<Database, typeof this.__table>[]):Promise<boolean> {
        const result = await this.__getInsertQuery(insertValues).execute();

        return result.length > 0;
    }

    override async createReturning(insertValues:InsertObject<Database, typeof this.__table>[], selections?:SelectExpression<Database, typeof this.__table>):Promise<TransformTableToObject<ServerTable>[]> {
        const insertQuery = this.__getInsertQuery(insertValues);

        if(selections) {
            return insertQuery.returning(selections)
                .execute();
        }

        return insertQuery.returningAll()
            .execute();
    }

    override async createReturningOne(insertValues:InsertObject<Database, typeof this.__table>[], selections?:SelectExpression<Database, typeof this.__table>):Promise<TransformTableToObject<ServerTable> | undefined> {
        const insertQuery = this.__getInsertQuery(insertValues);

        if(selections) {
            return insertQuery.returning(selections)
                .executeTakeFirst();
        }

        return insertQuery.returningAll()
            .executeTakeFirst();
    }

    override async createReturningOneOrThrow(insertValues:InsertObject<Database, typeof this.__table>[], selections?:SelectExpression<Database, typeof this.__table>):Promise<TransformTableToObject<ServerTable>> {
        const insertQuery = this.__getInsertQuery(insertValues);

        if(selections) {
            return insertQuery.returning(selections)
                .executeTakeFirstOrThrow();
        }

        return insertQuery.returningAll()
            .executeTakeFirstOrThrow();
    }

    override async update([id]:[bigint], updateValue:UpdateObject<Database, typeof this.__table, typeof this.__table>):Promise<boolean> {
        const result = await this.__getUpdateQuery(id, updateValue)
            .execute();

        return result.length > 0;
    }

    override async updateReturningOneOrThrow([id]:[bigint], updateValue:UpdateObject<Database, typeof this.__table, typeof this.__table>, selections?:SelectExpression<Database, typeof this.__table>):Promise<TransformTableToObject<ServerTable>> {
        const updateQuery = this.__getUpdateQuery(id, updateValue);

        if(selections) {
            return updateQuery.returning(selections)
                .executeTakeFirstOrThrow();
        }

        return updateQuery.returningAll()
            .executeTakeFirstOrThrow();
    }

    override async remove([id]:[bigint]):Promise<boolean> {
        const result = await this.__getDeleteQuery(id)
            .execute();

        return result.length > 0;
    }

    override async removeReturningOneOrThrow([id]:[bigint], selections?:SelectExpression<Database, typeof this.__table>):Promise<TransformTableToObject<ServerTable>> {
        const deleteQuery = this.__getDeleteQuery(id);

        if(selections) {
            return deleteQuery.returning(selections)
                .executeTakeFirstOrThrow();
        }

        return deleteQuery.returningAll()
            .executeTakeFirstOrThrow();
    }
}
