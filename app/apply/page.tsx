'use client'
import React, { useState } from 'react'

export default function ApplyPage(){
  const [form, setForm] = useState({name:'', email:'', university:'', program:'', statement:''})
  const [saved, setSaved] = useState(false)

  function submit(e:React.FormEvent){
    e.preventDefault()
    // ذخیره در localStorage به عنوان نمونه
    const prev = JSON.parse(localStorage.getItem('applications') || '[]')
    prev.push({...form, id: Date.now()})
    localStorage.setItem('applications', JSON.stringify(prev))
    setSaved(true)
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-white">فرم ارسال درخواست</h2>
      <form onSubmit={submit} className="card p-6 max-w-2xl">
        <label className="block mb-2">نام و نام خانوادگی</label>
        <input required value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} className="w-full p-3 rounded mb-3"/>
        <label className="block mb-2">ایمیل</label>
        <input required value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} className="w-full p-3 rounded mb-3"/>
        <label className="block mb-2">دانشگاه</label>
        <input value={form.university} onChange={(e)=>setForm({...form, university:e.target.value})} className="w-full p-3 rounded mb-3"/>
        <label className="block mb-2">برنامه / رشته</label>
        <input value={form.program} onChange={(e)=>setForm({...form, program:e.target.value})} className="w-full p-3 rounded mb-3"/>
        <label className="block mb-2">بیانیهٔ هدف (SOP)</label>
        <textarea value={form.statement} onChange={(e)=>setForm({...form, statement:e.target.value})} className="w-full p-3 rounded mb-3" rows={6}/>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded bg-gradient-to-r from-primaryStart to-primaryEnd text-white">ارسال</button>
          {saved && <div className="text-green-600">درخواست با موفقیت ذخیره شد (در localStorage)</div>}
        </div>
      </form>
    </div>
  )
}
