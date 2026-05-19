import { Menu } from 'lucide-react'

export default function Header({ onToggleSidebar, isSidebarOpen }) {
  return (
    <header className="sticky top-0 z-30 bg-white shadow-soft border-b border-panda-light-pink">
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleSidebar}
            className="md:hidden p-2 hover:bg-panda-light-pink rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6 text-panda-dark" />
          </button>
          <h2 className="text-lg font-semibold text-panda-dark hidden md:block">
            Panda Bouquet HPP Calculator
          </h2>
        </div>

        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </div>
      </div>
    </header>
  )
}
