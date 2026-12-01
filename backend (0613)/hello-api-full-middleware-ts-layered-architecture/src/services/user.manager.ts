


class UserManager {
  userRepository

  constructor() {
    this.userRepository = new UserRepository()
  }

  getAllUsers(){
    this.userRepository.getAllUsers();
  }

  getUser(id: number ): User{

    return this.userRepository.getById(id);

  }

  insertUser(user: User){
      //... etc
  }

  updateUser(id: number, updateUser: User){

  }

  deleteUser(id: number){

  }

}