import React from 'react'

export default function SearchBar({value, onChange}:{value:string, onChange:(v:string)=>void}) {
  return (
    <div className="flex items-center gap-2">
      <input
        value={value}
        onChange={(e)=>onChange(e.target.value)}
        placeholder="جستجوی دانشگاه، رشته یا کشور..."
        className="flex-1 p-3 rounded-lg"
      />
    </div>
  )
}
