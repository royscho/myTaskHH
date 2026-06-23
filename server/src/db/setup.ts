import { DatabaseSync } from 'node:sqlite'
import path from 'path'
import fs from 'fs'

const isTest = process.env.NODE_ENV === 'test'
const DB_PATH = isTest
  ? ':memory:'
  : path.join(__dirname, '../../db/heartdb.sqlite')

if (!isTest) {
  fs.mkdirSync(path.join(__dirname, '../../db'), { recursive: true })
}

const db = new DatabaseSync(DB_PATH)

db.exec(`
  CREATE TABLE IF NOT EXISTS vitals (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    bpm          INTEGER NOT NULL,
    systolic     INTEGER NOT NULL,
    diastolic    INTEGER NOT NULL,
    notes        TEXT,
    recorded_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)

export default db
