import type { Response, Request, NextFunction } from 'express'

export const miPrimerMiddleware = (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  next()
}
