import React from 'react'

type Sch = {
  id: number;
  title: string;
  provider: string;
  country: string;
  deadline: string;
  amount?: number;
  description: string;
}

export default function ScholarshipCard({sch}:{sch:Sch}) {
  return (
    <div className="card p-4">
      <h4 className="font-bold text-lg">{sch.title}</h4>
      <div className="text-sm text-gray-600 mb-2">{sch.provider} — {sch.country}</div>
      <p className="text-sm text-gray-700 mb-3">{sch.description}</p>
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">مهلت: {sch.deadline}</div>
        <div className="text-sm font-semibold">{sch.amount ? strAmount(sch.amount) : ''}</div>
      </div>
    </div>
  )
}

function strAmount(a:any){ return a ? a + ' USD' : '' }
