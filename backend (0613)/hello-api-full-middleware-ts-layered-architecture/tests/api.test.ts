import request from 'supertest'
import app from '../src/app.js'

describe('users API', () => {
  it('lists, creates, reads, updates and deletes users through the API', async () => {
    const list = await request(app).get('/api/v1/users').expect(200)
    expect(list.body).toEqual(expect.arrayContaining([{ id: 1, name: 'Alice' }]))

    const created = await request(app).post('/api/v1/users').send({ name: 'Erin', role: 'student', id: 1 }).expect(201)
    const id = created.body.inserted as number
    await request(app).get(`/api/v1/users/${id}`).expect(200, { id, name: 'Erin', role: 'student' })
    await request(app).put(`/api/v1/users/${id}`).send({ name: 'Eva' }).expect(200, {
      changed: { id, name: 'Eva', role: 'student' },
    })
    await request(app).delete(`/api/v1/users/${id}`).expect(200)
    await request(app).get(`/api/v1/users/${id}`).expect(404)
    await request(app).put(`/api/v1/users/${id}`).send({ name: 'Eva' }).expect(404)
    await request(app).delete(`/api/v1/users/${id}`).expect(404)
  })

  it('rejects invalid bodies and does not reuse an existing ID after deletion', async () => {
    await request(app).post('/api/v1/users').send({}).expect(400)
    await request(app).put('/api/v1/users/1').send({}).expect(400)
    await request(app).delete('/api/v1/users/2').expect(200)
    const created = await request(app).post('/api/v1/users').send({ name: 'New' }).expect(201)
    expect(created.body.inserted).toBe(5)
    await request(app).get('/api/v1/users/4').expect(200, { id: 4, name: 'Dave' })
  })
})

describe('restaurants API', () => {
  it('requires the API key and returns restaurant menus', async () => {
    await request(app).get('/api/v1/restaurants').expect(401)
    const auth = { 'x-api-key': 'daw2' }
    await request(app).get('/api/v1/restaurants/1').set(auth).expect(200)
    const response = await request(app).get('/api/v1/restaurants/1/menus').set(auth).expect(200)
    expect(response.body).toHaveLength(2)
    await request(app).get('/api/v1/restaurants/A/menus').set(auth).expect(200, [])
    await request(app).get('/api/v1/restaurants/missing/menus').set(auth).expect(404)
  })

  it('supports mutations and handles missing resources and invalid input', async () => {
    const auth = { 'x-api-key': 'daw2' }
    await request(app).post('/api/v1/restaurants').set(auth).send({ name: 'Bad', menus: 'invalid' }).expect(400)
    const created = await request(app).post('/api/v1/restaurants').set(auth).send({ name: 'New', menus: [3] }).expect(201)
    const id = created.body.inserted as number
    await request(app).get(`/api/v1/restaurants/${id}/menus`).set(auth).expect(200)
    await request(app).put(`/api/v1/restaurants/${id}`).set(auth).send({ name: 'Updated' }).expect(200)
    await request(app).delete(`/api/v1/restaurants/${id}`).set(auth).expect(200)
    await request(app).put(`/api/v1/restaurants/${id}`).set(auth).send({ name: 'Updated' }).expect(404)
    await request(app).delete(`/api/v1/restaurants/${id}`).set(auth).expect(404)
  })
})
