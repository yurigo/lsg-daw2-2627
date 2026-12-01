import type { Request, Response } from 'express'
import UserManager from '../services/user.manager.js'

export default class UsersController {
  private um = new UserManager()

  getAllUsers = (_req: Request, res: Response) => {
    res.json(this.um.getAllUsers())
  }

  getUser = (req: Request, res: Response) => {
    const user = this.um.getUser(Number(req.params.ID))
    if (!user) return res.status(404).json({ message: 'USER NOT FOUND' })
    return res.json(user)
  }

  insertUser = (req: Request, res: Response) => {
    const body: unknown = req.body
    if (!body || typeof body !== 'object' || !('name' in body) || typeof body.name !== 'string') {
      return res.status(400).json({ message: 'name is required' })
    }
    const user = this.um.insertUser({ ...body, name: body.name })
    return res.status(201).json({ inserted: user.id })
  }

  updateUser = (req: Request, res: Response) => {
    const body: unknown = req.body
    if (!body || typeof body !== 'object' || !('name' in body) || typeof body.name !== 'string') {
      return res.status(400).json({ message: 'name is required' })
    }
    const user = this.um.updateUser(Number(req.params.ID), body.name)
    if (!user) return res.status(404).json({ message: 'USER NOT FOUND' })
    return res.status(200).json({ changed: user })
  }

  deleteUser = (req: Request, res: Response) => {
    if (!this.um.deleteUser(Number(req.params.ID))) {
      return res.status(404).json({ message: 'USER NOT FOUND' })
    }
    return res.json({ message: 'usuario borrado!!' })
  }
}
