import { Request, Response, NextFunction } from 'express'
import { validateVital } from '../middleware/validate'

function mockReqRes(body: object) {
  const req = { body } as Request
  const res = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn().mockReturnThis(),
  } as unknown as Response
  const next = jest.fn() as NextFunction
  return { req, res, next }
}

const valid = { bpm: 72, systolic: 120, diastolic: 80 }

describe('validateVital', () => {
  it('calls next() for valid body', () => {
    const { req, res, next } = mockReqRes(valid)
    validateVital(req, res, next)
    expect(next).toHaveBeenCalled()
    expect(res.status).not.toHaveBeenCalled()
  })

  it('rejects bpm below 30', () => {
    const { req, res, next } = mockReqRes({ ...valid, bpm: 10 })
    validateVital(req, res, next)
    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ field: 'bpm' }),
    )
    expect(next).not.toHaveBeenCalled()
  })

  it('rejects bpm above 250', () => {
    const { req, res, next } = mockReqRes({ ...valid, bpm: 300 })
    validateVital(req, res, next)
    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ field: 'bpm' }),
    )
  })

  it('rejects diastolic >= systolic', () => {
    const { req, res, next } = mockReqRes({
      ...valid,
      diastolic: 120,
      systolic: 120,
    })
    validateVital(req, res, next)
    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ field: 'diastolic' }),
    )
  })

  it('rejects notes over 500 chars', () => {
    const { req, res, next } = mockReqRes({ ...valid, notes: 'x'.repeat(501) })
    validateVital(req, res, next)
    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ field: 'notes' }),
    )
  })
})
