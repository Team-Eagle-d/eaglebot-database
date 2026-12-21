import type { InsertObject, Kysely, SelectExpression, Transaction, UpdateObject } from "kysely";
import type { BaseTable, Database } from "../types/database.type";
import type { IdableType } from "../types/idable.type";
import type { TransformTableToObject } from "../types/transform-table-to-object.type";

export type RepositoryTransactionType<
    TDatabase extends Database,
    TTable extends BaseTable,
    TTableType extends keyof TDatabase,
    TResult,
    TRepository extends BaseRepository<TDatabase, TTable, TTableType> = BaseRepository<TDatabase, TTable, TTableType>
> = (repo:TRepository, transaction:Transaction<TDatabase>) => Promise<TResult>;

export abstract class BaseRepository<
    TDatabase extends Database,
    TTable extends BaseTable,
    TTableType extends keyof TDatabase
> {
    public constructor(
        protected readonly _client:Kysely<TDatabase>
    ) {}

    /**
     * Repository에서 트랜잭션을 시작합니다.
     * @param this 현재 클래스의 this
     * @param callback 레포지토리 고유의 트랜잭션 콜백
     * @returns callback에 대한 반환값
     */
    async transaction<
        TResult,
        TRepository extends BaseRepository<TDatabase, TTable, TTableType>
    >(
        this:TRepository,
        callback:RepositoryTransactionType<TDatabase, TTable, TTableType, TResult, TRepository>
    ):Promise<TResult> {
        const RepoConstructor = this.constructor as new (client:Kysely<TDatabase>) => TRepository;

        return this._client.transaction()
            .execute(async (transaction) => callback(
                new RepoConstructor(transaction),
                transaction
            ));
    }

    // 최소한 있어야 하는 것들
    abstract getOne(ids:IdableType[]):Promise<TransformTableToObject<TTable> | undefined>;
    abstract getOneOrThrow(ids:IdableType[]):Promise<TransformTableToObject<TTable>>;
    abstract getAll():Promise<TransformTableToObject<TTable>[]>;

    abstract create(insertValues:InsertObject<TDatabase, TTableType>[]):Promise<boolean>;
    abstract createReturning(insertValues:InsertObject<TDatabase, TTableType>[]):Promise<TransformTableToObject<TTable>[]>;
    abstract createReturning(insertValues:InsertObject<TDatabase, TTableType>[], selections:SelectExpression<TDatabase, TTableType>):Promise<TransformTableToObject<TTable>[]>;
    abstract createReturningOne(insertValues:InsertObject<TDatabase, TTableType>[]):Promise<TransformTableToObject<TTable> | undefined>;
    abstract createReturningOne(insertValues:InsertObject<TDatabase, TTableType>[], selections:SelectExpression<TDatabase, TTableType>):Promise<TransformTableToObject<TTable> | undefined>;
    abstract createReturningOneOrThrow(insertValues:InsertObject<TDatabase, TTableType>[]):Promise<TransformTableToObject<TTable>>;
    abstract createReturningOneOrThrow(insertValues:InsertObject<TDatabase, TTableType>[], selections:SelectExpression<TDatabase, TTableType>):Promise<TransformTableToObject<TTable>>;

    abstract update(ids:IdableType[], updateValue:UpdateObject<TDatabase, TTableType, TTableType>):Promise<boolean>;
    abstract updateReturningOneOrThrow(ids:IdableType[], updateValue:UpdateObject<TDatabase, TTableType, TTableType>):Promise<TransformTableToObject<TTable>>;
    abstract updateReturningOneOrThrow(ids:IdableType[], updateValue:UpdateObject<TDatabase, TTableType, TTableType>, selections:SelectExpression<TDatabase, TTableType>):Promise<TransformTableToObject<TTable>>;

    abstract remove(ids:IdableType[]):Promise<boolean>;
    abstract removeReturningOneOrThrow(ids:IdableType[]):Promise<TransformTableToObject<TTable>>;
    abstract removeReturningOneOrThrow(ids:IdableType[], selections:SelectExpression<TDatabase, TTableType>):Promise<TransformTableToObject<TTable>>;
}
