import '../styles/globals.css'
import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export const metadata = {
  title: 'پلتفرم پذیرش تحصیلی',
  description: 'جستجو و مدیریت اپلیکیشن‌های تحصیلی با هوش مصنوعی - نسخه نمونه',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen">
        <div className="max-w-6xl mx-auto px-4">
          <Navbar />
          <main className="py-8">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
