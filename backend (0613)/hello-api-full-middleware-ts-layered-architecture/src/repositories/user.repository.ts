import { users } from '../data/users.js'

class UserRepository {
  getAllUsers(): [User] {
    return users;
  }

  getUser(id: number): User {
    return users.find(u => u.id === id)
  }
}
