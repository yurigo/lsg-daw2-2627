import { users } from '../data/users.js'
import type { User } from '../interfaces/user.js'

export default class UserRepository {
  getAllUsers(): User[] {
    return users
  }

  getUser(id: number): User | undefined {
    return users.find(user => user.id === id)
  }

  insertUser(data: { name: string }): User {
    const id = Math.max(0, ...users.map(user => user.id)) + 1
    const user = { ...data, id }
    users.push(user)
    return user
  }

  updateUser(id: number, name: string): User | undefined {
    const user = this.getUser(id)
    if (user) user.name = name
    return user
  }

  deleteUser(id: number): boolean {
    const index = users.findIndex(user => user.id === id)
    if (index === -1) return false
    users.splice(index, 1)
    return true
  }
}
