import { type Request, Response, NextFunction } from 'express'

export function validateID(req: Request, res: Response, next: NextFunction) {
  const id = Number(req.params.ID)

  // const user = users.find((elementoVisitado) => {
  //     //return true;
  //     return elementoVisitado.id === id;
  // })

  const index = users.findIndex((elementoVisitado) => {
    //return true;
    return elementoVisitado.id === id
  })

  req.DATA = {
    index,
    user: users[index],
  }

  // if (index === -1) return res.status(404).json({ message: "🦄🦄🦄🦄🦄 Usuario no encontrado 🦄🦄🦄🦄🦄" })
  if (index === -1) return next('USER NOT FOUND')

  next()
}
