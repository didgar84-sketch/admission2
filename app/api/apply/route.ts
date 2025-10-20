import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(request: Request) {
  const body = await request.json()
  const file = path.join(process.cwd(), 'data', 'submissions.json')
  let arr = []
  try {
    const content = fs.readFileSync(file, 'utf-8')
    arr = JSON.parse(content)
  } catch (e) {
    arr = []
  }
  arr.push({...body, id: Date.now()})
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, JSON.stringify(arr, null, 2))
  } catch (e) {
    // ignore write errors in readonly env
  }
  return NextResponse.json({status:'ok', saved: true})
}
