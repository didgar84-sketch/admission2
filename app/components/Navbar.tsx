import React from 'react'
import Link from 'next/link'

export default function Navbar(){
  return (
    <nav className="flex items-center justify-between py-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primaryStart to-primaryEnd flex items-center justify-center text-white font-bold">پ</div>
        <span className="text-white font-semibold text-lg">پلتفرم پذیرش</span>
      </div>
      <div className="flex items-center gap-4">
        <Link href="/universities" className="text-white">دانشگاه‌ها</Link>
        <Link href="/scholarships" className="text-white">بورسیه‌ها</Link>
        <Link href="/apply" className="text-white">ارسال درخواست</Link>
      </div>
    </nav>
  )
}
