export class AbstractRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    async create(data) {
        return this.model.create(data);
    }
    async update(filter, newData, options = {
        new: true,
        runValidators: true,
    }) {
        return this.model.findOneAndUpdate(filter, newData, options);
    }
    async delete(filter) {
        return this.model.deleteOne(filter);
    }
    async getOne(filter) {
        return this.model.findOne(filter);
    }
    async findById(id) {
        return this.model.findById(id);
    }
    async getMany(filter, options = {}) {
        return this.model.find(filter);
    }
    async deleteMany(filter) {
        return this.model.deleteMany(filter);
    }
}
//# sourceMappingURL=abstract.repository.js.map