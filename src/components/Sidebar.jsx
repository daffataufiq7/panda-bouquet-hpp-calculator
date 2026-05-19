import {
  Home,
  Calculator,
  BookTemplate,
  History,
  Info,
  Menu,
  X,
  Flower2
} from 'lucide-react'

export default function Sidebar({ currentPage, onNavigate, isOpen, onToggle }) {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: Home,
    },
    {
      id: 'calculator',
      label: 'Kalkulator HPP',
      icon: Calculator,
    },
    {
      id: 'templates',
      label: 'Template Buket',
      icon: BookTemplate,
    },
    {
      id: 'history',
      label: 'Riwayat',
      icon: History,
    },
    {
      id: 'about',
      label: 'Tentang',
      icon: Info,
    },
  ]

  return (
    <>
      {/* Mobile toggle button - moved to Header now */}

      {/* Sidebar backdrop for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:relative w-64 h-screen bg-white shadow-soft-lg flex flex-col z-50 md:z-0 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-panda-light-pink">
          <div className="flex items-center gap-3">
            <Flower2 className="w-8 h-8 text-panda-pink" />
            <div>
              <h1 className="font-bold text-lg text-panda-dark">Panda Bouquet</h1>
              <p className="text-xs text-gray-500">HPP Calculator</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = currentPage === item.id

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                  isActive
                    ? 'bg-panda-light-pink text-panda-dark shadow-soft'
                    : 'text-gray-600 hover:bg-panda-cream hover:text-panda-dark'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-panda-light-pink">
          <p className="text-xs text-gray-500 text-center">
            © 2024 Panda Bouquet<br />
            Usaha Buket Rumahan
          </p>
        </div>
      </aside>
    </>
  )
}
