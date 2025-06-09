import { Link, usePage } from '@inertiajs/react'

interface Props {
  children: React.ReactNode
}

export function LayoutAccount(props: Props) {
  const { children } = props
  const { user } = usePage<any>().props

  const fullName = user.firstName + ' ' + user.lastName

  return (
    <div className="flex gap-10 flex-col lg:pt-0 lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-80 border-r border-gray-200 pr-6">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-200 mb-4">
          <p className="font-medium text-lg">{fullName}</p>
        </div>
        <nav className="space-y-1">
          <Link
            href="/my-posts"
            className="block py-2 px-4 rounded hover:bg-gray-700 transition-colors"
          >
            My Posts
          </Link>
          <Link
            href="/profiles"
            className="block py-2 px-4 rounded hover:bg-gray-700 transition-colors"
          >
            Profiles
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1">{children}</div>
    </div>
  )
}
