import { RequestHandler } from 'express'

interface FieldRule {
  min: number
  max: number
}

const RULES: Record<string, FieldRule> = {
  bpm: { min: 30, max: 250 },
  systolic: { min: 70, max: 250 },
  diastolic: { min: 40, max: 150 },
}

export const validateVital: RequestHandler = (req, res, next) => {
  const body = req.body as Record<string, unknown>

  for (const [field, rule] of Object.entries(RULES)) {
    const val = body[field]
    if (val === undefined || val === null) {
      res.status(400).json({ error: `${field} is required`, field })
      return
    }
    if (
      !Number.isInteger(val) ||
      (val as number) < rule.min ||
      (val as number) > rule.max
    ) {
      res.status(400).json({
        error: `${field} must be an integer between ${rule.min} and ${rule.max}`,
        field,
      })
      return
    }
  }

  const { diastolic, systolic, notes } = body as {
    diastolic: number
    systolic: number
    notes?: unknown
  }

  if (diastolic >= systolic) {
    res.status(400).json({
      error: 'diastolic must be less than systolic',
      field: 'diastolic',
    })
    return
  }

  if (notes !== undefined && notes !== null) {
    if (typeof notes !== 'string' || notes.length > 500) {
      res.status(400).json({
        error: 'notes must be a string, max 500 chars',
        field: 'notes',
      })
      return
    }
  }

  next()
}
