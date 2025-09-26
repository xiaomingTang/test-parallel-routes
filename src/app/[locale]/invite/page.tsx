import Link from "next/link"

export default function Index() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Invite Page</h1>
      <Link href="/en/search">
        <button className="px-4 py-2 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-600 active:bg-blue-700">
          search
        </button>
      </Link>
    </div>
  )
}
