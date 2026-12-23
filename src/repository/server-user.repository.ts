import type { InsertObject, SelectExpression, TableExpressionOrList, UpdateObject } from "kysely";
import type { Database, ServerUserTable } from "../types/database.type";
import { BaseRepository } from "./base.repository";
import type { TransformTableToObject } from "../types/transform-table-to-object.type";

export class ServerUserRepository extends BaseRepository<Database, ServerUserTable, "serverUser"> {
    private readonly __table = "serverUser" satisfies TableExpressionOrList<Database, never>;

    // helpers
    private __getInsertQuery(insertValues:InsertObject<Database, typeof this.__table>[]) {
        return this._client.insertInto(this.__table)
            .values(insertValues);
    }

    private __getUpdateQuery(serverId:bigint, userId:bigint, updateValue:UpdateObject<Database, typeof this.__table, typeof this.__table>) {
        return this._client.updateTable(this.__table)
            .set(updateValue)
            .where(({ eb }) => {
                return eb.and([
                    eb("serverUser.discordServerId", "=", serverId),
                    eb("serverUser.discordUserId", "=", userId)
                ]);
            });
    }

    private __getDeleteQuery(serverId:bigint, userId:bigint) {
        return this._client.deleteFrom(this.__table)
            .where(({ eb }) => {
                return eb.and([
                    eb("serverUser.discordServerId", "=", serverId),
                    eb("serverUser.discordUserId", "=", userId)
                ]);
            });
    }

    // implemented methods
    override async getOne([serverId, userId]:[bigint, bigint]) {
        return this._client.selectFrom(this.__table)
            .selectAll()
            .where(({ eb }) => {
                return eb.and([
                    eb("serverUser.discordServerId", "=", serverId),
                    eb("serverUser.discordUserId", "=", userId)
                ]);
            })
            .executeTakeFirst();
    }

    override async getOneOrThrow([serverId, userId]:[bigint, bigint]) {
        return this._client.selectFrom(this.__table)
            .selectAll()
            .where(({ eb }) => {
                return eb.and([
                    eb("serverUser.discordServerId", "=", serverId),
                    eb("serverUser.discordUserId", "=", userId)
                ]);
            })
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

    override async createReturning(insertValues:InsertObject<Database, typeof this.__table>[], selections?:SelectExpression<Database, typeof this.__table>):Promise<TransformTableToObject<ServerUserTable>[]> {
        const insertQuery = this.__getInsertQuery(insertValues);

        if(selections) {
            return insertQuery.returning(selections)
                .execute();
        }

        return insertQuery.returningAll()
            .execute();
    }

    override async createReturningOne(insertValues:InsertObject<Database, typeof this.__table>[], selections?:SelectExpression<Database, typeof this.__table>):Promise<TransformTableToObject<ServerUserTable> | undefined> {
        const insertQuery = this.__getInsertQuery(insertValues);

        if(selections) {
            return insertQuery.returning(selections)
                .executeTakeFirst();
        }

        return insertQuery.returningAll()
            .executeTakeFirst();
    }

    override async createReturningOneOrThrow(insertValues:InsertObject<Database, typeof this.__table>[], selections?:SelectExpression<Database, typeof this.__table>):Promise<TransformTableToObject<ServerUserTable>> {
        const insertQuery = this.__getInsertQuery(insertValues);

        if(selections) {
            return insertQuery.returning(selections)
                .executeTakeFirstOrThrow();
        }

        return insertQuery.returningAll()
            .executeTakeFirstOrThrow();
    }

    override async update([serverId, userId]:[bigint, bigint], updateValue:UpdateObject<Database, typeof this.__table, typeof this.__table>):Promise<boolean> {
        const result = await this.__getUpdateQuery(serverId, userId, updateValue)
            .execute();

        return result.length > 0;
    }

    override async updateReturningOneOrThrow([serverId, userId]:[bigint, bigint], updateValue:UpdateObject<Database, typeof this.__table, typeof this.__table>, selections?:SelectExpression<Database, typeof this.__table>):Promise<TransformTableToObject<ServerUserTable>> {
        const updateQuery = this.__getUpdateQuery(serverId, userId, updateValue);

        if(selections) {
            return updateQuery.returning(selections)
                .executeTakeFirstOrThrow();
        }

        return updateQuery.returningAll()
            .executeTakeFirstOrThrow();
    }

    override async remove([serverId, userId]:[bigint, bigint]):Promise<boolean> {
        const result = await this.__getDeleteQuery(serverId, userId)
            .execute();

        return result.length > 0;
    }

    override async removeReturningOneOrThrow([serverId, userId]:[bigint, bigint], selections?:SelectExpression<Database, typeof this.__table>):Promise<TransformTableToObject<ServerUserTable>> {
        const deleteQuery = this.__getDeleteQuery(serverId, userId);

        if(selections) {
            return deleteQuery.returning(selections)
                .executeTakeFirstOrThrow();
        }

        return deleteQuery.returningAll()
            .executeTakeFirstOrThrow();
    }
}
