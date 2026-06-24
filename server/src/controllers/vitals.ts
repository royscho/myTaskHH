import { RequestHandler } from 'express'
import db from '../db/setup'
import { Vital, VitalBody, VitalStats } from '../types'

export const getAll: RequestHandler = (req, res) => {
  const {
    sort = 'date',
    order = 'asc',
    minBpm,
    maxBpm,
  } = req.query as Record<string, string>
  let query = 'SELECT * FROM vitals'
  const conditions: string[] = []
  const params: number[] = []
  if (minBpm) {
    conditions.push('bpm >= ?')
    params.push(Number(minBpm))
  }
  if (maxBpm) {
    conditions.push('bpm <= ?')
    params.push(Number(maxBpm))
  }
  if (conditions.length) query += ' WHERE ' + conditions.join(' AND ')
  const col = sort === 'bpm' ? 'bpm' : 'recorded_at'
  const dir = order === 'desc' ? 'DESC' : 'ASC'
  query += ` ORDER BY ${col} ${dir}`
  const data = db.prepare(query).all(...params) as unknown as Vital[]
  res.json({ data, count: data.length })
}

export const getOne: RequestHandler = (req, res) => {
  const data = db
    .prepare('SELECT * FROM vitals WHERE id = ?')
    .get(req.params.id) as unknown as Vital | undefined
  if (!data) {
    res.status(404).json({ error: 'Not found' })
    return
  }
  res.json({ data })
}

export const create: RequestHandler = (req, res, next) => {
  try {
    const { bpm, systolic, diastolic, notes = null } = req.body as VitalBody
    const result = db
      .prepare(
        'INSERT INTO vitals (bpm, systolic, diastolic, notes) VALUES (?, ?, ?, ?)',
      )
      .run(bpm, systolic, diastolic, notes)
    const data = db
      .prepare('SELECT * FROM vitals WHERE id = ?')
      .get(result.lastInsertRowid) as unknown as Vital
    res.status(201).json({ data })
  } catch (error) {
    next(error)
  }
}

export const update: RequestHandler = (req, res, next) => {
  try {
    const existing = db
      .prepare('SELECT id FROM vitals WHERE id = ?')
      .get(req.params.id)
    if (!existing) {
      res.status(404).json({ error: 'Not found' })
      return
    }
    const { bpm, systolic, diastolic, notes = null } = req.body as VitalBody
    db.prepare(
      'UPDATE vitals SET bpm = ?, systolic = ?, diastolic = ?, notes = ? WHERE id = ?',
    ).run(bpm, systolic, diastolic, notes, req.params.id)
    const data = db
      .prepare('SELECT * FROM vitals WHERE id = ?')
      .get(req.params.id) as unknown as Vital
    res.json({ data })
  } catch (error) {
    next(error)
  }
}

export const remove: RequestHandler = (req, res, next) => {
  try {
    const existing = db
      .prepare('SELECT id FROM vitals WHERE id = ?')
      .get(req.params.id)
    if (!existing) {
      res.status(404).json({ error: 'Not found' })
      return
    }
    db.prepare('DELETE FROM vitals WHERE id = ?').run(req.params.id)
    res.json({ message: 'deleted' })
  } catch (error) {
    next(error)
  }
}

export const getStats: RequestHandler = (_req, res) => {
  const data = db
    .prepare(
      `
    SELECT
      ROUND(AVG(bpm), 1)       AS avgBpm,
      MIN(bpm)                  AS minBpm,
      MAX(bpm)                  AS maxBpm,
      ROUND(AVG(systolic), 1)  AS avgSystolic,
      ROUND(AVG(diastolic), 1) AS avgDiastolic,
      COUNT(*)                  AS count
    FROM vitals
  `,
    )
    .get() as unknown as VitalStats
  res.json({ data })
}
