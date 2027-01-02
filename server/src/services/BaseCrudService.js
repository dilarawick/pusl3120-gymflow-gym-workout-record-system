// Reusable create, read, update and delete for any Mongoose model.
export default class BaseCrudService {
  constructor(model) {
    this.model = model;
  }

  findAll(filter = {}, { populate, sort = { createdAt: 1 } } = {}) {
    const query = this.model.find(filter).sort(sort);
    return populate ? query.populate(populate) : query;
  }

  findById(id, { populate } = {}) {
    const query = this.model.findById(id);
    return populate ? query.populate(populate) : query;
  }

  create(data) {
    return this.model.create(data);
  }

  updateById(id, changes) {
    return this.model.findByIdAndUpdate(id, changes, { new: true, runValidators: true });
  }

  deleteById(id) {
    return this.model.findByIdAndDelete(id);
  }
}
