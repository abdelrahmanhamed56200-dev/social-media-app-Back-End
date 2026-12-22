import type { Model, QueryFilter, QueryOptions, UpdateQuery } from "mongoose";
export declare abstract class AbstractRepository<T> {
    protected readonly model: Model<T, any, any, any>;
    protected constructor(model: Model<T, any, any, any>);
    create(data: T): Promise<import("mongoose").IfAny<T, any, any>>;
    update(filter: QueryFilter<T>, newData: UpdateQuery<T>, options?: QueryOptions<T>): Promise<any>;
    delete(filter: QueryFilter<T>): Promise<any>;
    getOne(filter: QueryFilter<T>): Promise<any>;
    findById(id: string): Promise<any>;
    getMany(filter: QueryFilter<T>, options?: QueryOptions<T>): Promise<any>;
    deleteMany(filter: QueryFilter<T>): Promise<any>;
}
//# sourceMappingURL=abstract.repository.d.ts.map