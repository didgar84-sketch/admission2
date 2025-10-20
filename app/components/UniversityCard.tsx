import React from 'react'
import Link from 'next/link'

type Univ = {
  id: number;
  name: string;
  persian_name?: string;
  country: string;
  city: string;
  level: string;
  fields: string[];
  deadline: string;
  tuition: number;
  scholarship_available: boolean;
  description: string;
  apply_link: string;
}

export default function UniversityCard({univ}:{univ:Univ}) {
  return (
    <div className="card p-4">
      <h4 className="font-bold text-lg">{univ.persian_name ?? univ.name}</h4>
      <div className="text-sm text-gray-600 mb-2">{univ.country} — {univ.city} — {univ.level}</div>
      <p className="text-sm text-gray-700 mb-3">{univ.description}</p>
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">مهلت: {univ.deadline}</div>
        <div className="flex gap-2">
          <a href={univ.apply_link} target="_blank" rel="noreferrer" className="text-sm underline">صفحه اپلای</a>
          <Link href={`/universities?id=${univ.id}`} className="px-3 py-1 rounded bg-gradient-to-r from-primaryStart to-primaryEnd text-white text-sm">جزئیات</Link>
        </div>
      </div>
    </div>
  )
}
