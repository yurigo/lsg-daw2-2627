import { users } from '../users.js'

import { Request, Response, NextFunction } from 'express'

export default class UsersController {
  // private int a;
  // private int b;

  // public UserController(){

  // }

  a
  b
  um

  constructor() {
    this.a = 0
    this.b = 0
    this.um = new UserManager();
  }

  getAllUsers(req: Request, res: Response) {
    res.json(um.getAllUsers())
  }

  getUser(req: Request, res: Response) {
    // const user = req.DATA?.user
    // res.json(user)

    const id = parseInt(req.params.ID);
    const user: User = this.um.getUser(id);
    res.json(user);

  }

  insertUser(req: Request, res: Response) {
    const newUser = req.body

    const newID = users.length + 1

    users.push({
      ...newUser,
      id: newID,
    })

    res.status(201).json({ inserted: newID })
  }

  updateUser(req: Request, res: Response, next: NextFunction) {
    const dataToChange = req.body
    const foundElement = req.DATA?.user

    if (!foundElement) {
      return next('not found')
    }

    foundElement.name = dataToChange.name
    res.status(200).json({ changed: foundElement })
  }

  deleteUser(req: Request, res: Response) {
    const deleted = users.splice(req.DATA.index, 1)
    res.json({ message: 'usuario borrado!!' })
  }
}
