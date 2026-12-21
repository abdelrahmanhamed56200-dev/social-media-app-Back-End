import type { Model, QueryFilter, QueryOptions, UpdateQuery } from "mongoose";

export abstract class AbstractRepository<T> {
  protected constructor(protected readonly model: Model<T, any, any, any>) {}

  async create(data: T) {
    return this.model.create(data);
  }

  async update(
    filter: QueryFilter<T>,
    newData: UpdateQuery<T>,
    options: QueryOptions<T> = {
      new: true,
      runValidators: true,
    },
  ) {
    return this.model.findOneAndUpdate(filter, newData, options);
  }

  async delete(filter: QueryFilter<T>) {
    return this.model.deleteOne(filter);
  }

  async getOne(filter: QueryFilter<T>) {
    return this.model.findOne(filter);
  }

  async findById(id: string) {
    return this.model.findById(id);
  }

  async getMany(filter: QueryFilter<T>, options: QueryOptions<T> = {}) {
    return this.model.find(filter);
  }

  async deleteMany(filter: QueryFilter<T>) {
    return this.model.deleteMany(filter);
  }
}
