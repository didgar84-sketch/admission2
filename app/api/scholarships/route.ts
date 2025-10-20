import { NextResponse } from 'next/server'

const scholarships = [
  {id:1, title:'بورس تحقیقاتی کانادا', provider:'Government of Canada', country:'کانادا', deadline:'2026-01-01', amount:15000, description:'کمک هزینه تحقیقاتی برای دانشجویان برجسته.'},
  {id:2, title:'بورس DAAD', provider:'DAAD', country:'آلمان', deadline:'2026-03-01', amount:12000, description:'بورس‌های تحصیلی DAAD برای مقاطع ارشد و دکتری.'}
]

export async function GET() {
  return NextResponse.json(scholarships)
}
