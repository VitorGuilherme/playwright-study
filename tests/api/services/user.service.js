export class UserService {
  constructor(req) {
    this.req = req;
  }

  async createUser(payload) {
    return await this.req.post("/api/users/register", { data: payload });
  }

  async getUserById(id) {
    return this.req.get(`/api/users/${id}`);
  }

  async deleteUser(id) {
    return await this.req.delete(`/api/users/${id}`);
  }
}
