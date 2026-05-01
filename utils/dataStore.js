import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dataFile = path.resolve(__dirname, '..', 'data', 'data.json')
let cache = null

const loadData = async () => {
  if (!cache) {
    let raw = await fs.readFile(dataFile, 'utf8')
    raw = raw.replace(/^\uFEFF/, '').trim()
    cache = JSON.parse(raw)
  }
  return cache
}

const saveData = async (data) => {
  cache = data
  await fs.writeFile(dataFile, JSON.stringify(data, null, 2), 'utf8')
}

export const getTable = async (table) => {
  const data = await loadData()
  return data[table] || []
}

export const setTable = async (table, rows) => {
  const data = await loadData()
  data[table] = rows
  await saveData(data)
}

export const getNextId = async (table) => {
  const rows = await getTable(table)
  return rows.length > 0 ? Math.max(...rows.map((item) => item.id)) + 1 : 1
}

export const findById = async (table, id) => {
  const rows = await getTable(table)
  return rows.find((item) => item.id === Number(id))
}

export const createRow = async (table, payload) => {
  const rows = await getTable(table)
  const id = await getNextId(table)
  const newRow = { id, ...payload }
  rows.push(newRow)
  await setTable(table, rows)
  return newRow
}

export const updateRow = async (table, id, payload) => {
  const rows = await getTable(table)
  const index = rows.findIndex((item) => item.id === Number(id))
  if (index === -1) return null
  rows[index] = { ...rows[index], ...payload }
  await setTable(table, rows)
  return rows[index]
}

export const deleteRow = async (table, id) => {
  const rows = await getTable(table)
  const filtered = rows.filter((item) => item.id !== Number(id))
  await setTable(table, filtered)
  return filtered
}
