import React from 'react'
import ScholarshipCard from '../components/ScholarshipCard'

const scholarships = [
  {id:1, title:'بورس تحقیقاتی کانادا', provider:'Government of Canada', country:'کانادا', deadline:'2026-01-01', amount:15000, description:'کمک هزینه تحقیقاتی برای دانشجویان برجسته.'},
  {id:2, title:'بورس DAAD', provider:'DAAD', country:'آلمان', deadline:'2026-03-01', amount:12000, description:'بورس‌های تحصیلی DAAD برای مقاطع ارشد و دکتری.'},
  {id:3, title:'Erasmus Mundus', provider:'Erasmus', country:'EU', deadline:'2026-02-15', amount:20000, description:'بورس‌های مشترک اروپایی برای برنامه‌های منتخب.'}
]

export default function ScholarshipsPage(){
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-white">بورسیه‌ها</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {scholarships.map(s=> <ScholarshipCard key={s.id} sch={s} />)}
      </div>
    </div>
  )
}
