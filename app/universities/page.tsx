'use client'
import React, { useEffect, useState } from 'react'
import UniversityCard from '../components/UniversityCard'
import SearchBar from '../components/SearchBar'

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

export default function UniversitiesPage(){
  const [univs, setUnivs] = useState<Univ[]>([])
  const [q, setQ] = useState('')
  const [country, setCountry] = useState('')

  useEffect(()=> {
    fetch('/universities.json').then(r=>r.json()).then((d)=>setUnivs(d))
  },[])

  const filtered = univs.filter(u=>{
    const text = (u.persian_name ?? u.name) + ' ' + u.fields.join(' ')
    return (!q || text.includes(q)) && (!country || u.country === country)
  })

  const countries = Array.from(new Set(univs.map(u=>u.country)))

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-white">دانشگاه‌ها</h2>
      <div className="mb-4 flex gap-3">
        <SearchBar value={q} onChange={setQ} />
        <select className="p-3 rounded" value={country} onChange={(e)=>setCountry(e.target.value)}>
          <option value="">همه کشورها</option>
          {countries.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(u=> <UniversityCard key={u.id} univ={u} />)}
      </div>
    </div>
  )
}
