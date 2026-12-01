import UserRepository from '../repositories/user.repository.js'

export default class UserManager {
  private userRepository = new UserRepository()

  getAllUsers() {
    return this.userRepository.getAllUsers()
  }

  getUser(id: number) {
    return this.userRepository.getUser(id)
  }

  insertUser(data: { name: string }) {
    return this.userRepository.insertUser(data)
  }

  updateUser(id: number, name: string) {
    return this.userRepository.updateUser(id, name)
  }

  deleteUser(id: number) {
    return this.userRepository.deleteUser(id)
  }
}
