import express from 'express'
import { restaurants } from '../data/restaurant.js'
import { menus } from '../data/menus.js'

const router = express.Router()

router.get('/', (_req, res) => {
  res.json(restaurants)
})

router.get('/:ID', (req, res) => {
  const restaurant = restaurants.find(item => String(item.id) === req.params.ID)
  if (!restaurant) return res.status(404).json({ message: 'restaurante no encontrado' })
  return res.json(restaurant)
})

router.post('/', (req, res) => {
  const body: unknown = req.body
  if (!body || typeof body !== 'object' || !('name' in body) || typeof body.name !== 'string') {
    return res.status(400).json({ message: 'name is required' })
  }
  if ('menus' in body && (!Array.isArray(body.menus) || !body.menus.every((id: unknown) => typeof id === 'number'))) {
    return res.status(400).json({ message: 'menus must be an array of IDs' })
  }
  const id = Math.max(0, ...restaurants.map(item => typeof item.id === 'number' ? item.id : 0)) + 1
  restaurants.push({ ...body, id, name: body.name })
  return res.status(201).json({ inserted: id })
})

router.put('/:ID', (req, res) => {
  const restaurant = restaurants.find(item => String(item.id) === req.params.ID)
  if (!restaurant) return res.status(404).json({ message: 'restaurante no encontrado' })
  const body: unknown = req.body
  if (!body || typeof body !== 'object' || !('name' in body) || typeof body.name !== 'string') {
    return res.status(400).json({ message: 'name is required' })
  }
  restaurant.name = body.name
  return res.json({ changed: restaurant })
})

router.delete('/:ID', (req, res) => {
  const index = restaurants.findIndex(item => String(item.id) === req.params.ID)
  if (index === -1) return res.status(404).json({ error: 'id not found' })
  restaurants.splice(index, 1)
  return res.json({ message: 'restaurante borrado!!' })
})

router.get('/:ID/menus', (req, res) => {
  const restaurant = restaurants.find(item => String(item.id) === req.params.ID)
  if (!restaurant) return res.status(404).json({ message: 'restaurante no encontrado' })
  return res.json((restaurant.menus ?? []).map(id => menus.find(menu => menu.id === id)))
})

export default router
