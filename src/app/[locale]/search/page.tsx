"use client"

import { useRouter } from "next/navigation"

export default function Index() {
  const router = useRouter()
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Search Page</h1>
      <button
        className="px-4 py-2 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-600 active:bg-blue-700"
        onClick={() => {
          router.back()
        }}
      >
        close
      </button>
    </div>
  )
}
