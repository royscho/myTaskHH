import request from 'supertest'
import app from '../index'

describe('GET /api/vitals', () => {
  it('returns 200 with data array', async () => {
    const res = await request(app).get('/api/vitals')
    expect(res.status).toBe(200)
    expect(Array.isArray(res.body.data)).toBe(true)
    expect(typeof res.body.count).toBe('number')
  })
})

describe('POST /api/vitals', () => {
  it('creates record and returns 201', async () => {
    const res = await request(app)
      .post('/api/vitals')
      .send({ bpm: 72, systolic: 120, diastolic: 80, notes: 'test' })
    expect(res.status).toBe(201)
    expect(res.body.data).toMatchObject({
      bpm: 72,
      systolic: 120,
      diastolic: 80,
      notes: 'test',
    })
    expect(typeof res.body.data.id).toBe('number')
  })

  it('returns 400 for bpm out of range', async () => {
    const res = await request(app)
      .post('/api/vitals')
      .send({ bpm: 10, systolic: 120, diastolic: 80 })
    expect(res.status).toBe(400)
    expect(res.body.field).toBe('bpm')
  })
})

describe('GET /api/vitals/stats', () => {
  it('returns stats object', async () => {
    const res = await request(app).get('/api/vitals/stats')
    expect(res.status).toBe(200)
    expect(res.body.data).toHaveProperty('count')
  })
})

describe('GET /api/vitals/:id', () => {
  it('returns 404 for unknown id', async () => {
    const res = await request(app).get('/api/vitals/99999')
    expect(res.status).toBe(404)
  })
})

describe('DELETE /api/vitals/:id', () => {
  it('deletes an existing record', async () => {
    const create = await request(app)
      .post('/api/vitals')
      .send({ bpm: 60, systolic: 110, diastolic: 70 })
    const id = create.body.data.id as number
    const del = await request(app).delete(`/api/vitals/${id}`)
    expect(del.status).toBe(200)
    expect(del.body.message).toBe('deleted')
  })
})
