import React from 'react'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="text-gray-900">
      <section className="text-center py-16">
        <h1 className="text-4xl font-bold text-white mb-4">پلتفرم رایگان پذیرش تحصیلی</h1>
        <p className="text-white/90 max-w-2xl mx-auto">
          جستجو، تطبیق و مدیریت اپلیکیشن‌های تحصیلی با راهنمایی هوشمند — مخصوص ایرانیان.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link href="/universities" className="px-6 py-3 rounded-full bg-gradient-to-r from-primaryStart to-primaryEnd text-white">جستجوی دانشگاه‌ها</Link>
          <Link href="/scholarships" className="px-6 py-3 rounded-full border border-white text-white">بورسیه‌ها</Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <h3 className="font-semibold text-lg mb-2">موتور تطبیق هوشمند</h3>
          <p className="text-sm text-gray-600">رزومه و اهداف شما را با برنامه‌ها تطبیق می‌دهد و احتمال پذیرش را تخمین می‌زند.</p>
        </div>
        <div className="card p-6">
          <h3 className="font-semibold text-lg mb-2">تولید SOP/CV</h3>
          <p className="text-sm text-gray-600">قالب‌های سفارشی و تولید خودکار متن به زبان فارسی.</p>
        </div>
        <div className="card p-6">
          <h3 className="font-semibold text-lg mb-2">یادآور ددلاین</h3>
          <p className="text-sm text-gray-600">مدیریت ددلاین‌ها و پیگیری درخواست‌ها.</p>
        </div>
      </section>
    </div>
  )
}
