import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import CalculatorPage from './pages/CalculatorPage'
import TemplatePage from './pages/TemplatePage'
import HistoryPage from './pages/HistoryPage'
import AboutPage from './pages/AboutPage'
import Header from './components/Header'
import FloralBackground from './components/FloralBackground'

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  useEffect(() => {
    // Close sidebar on mobile by default
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false)
    }
  }, [])

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />
      case 'calculator':
        return <CalculatorPage />
      case 'templates':
        return <TemplatePage />
      case 'history':
        return <HistoryPage />
      case 'about':
        return <AboutPage />
      default:
        return <Dashboard onNavigate={setCurrentPage} />
    }
  }

  return (
    <div className="flex min-h-screen bg-panda-cream">
      <FloralBackground />
      <Sidebar
        currentPage={currentPage}
        onNavigate={(page) => {
          setCurrentPage(page)
          if (window.innerWidth < 768) {
            setIsSidebarOpen(false)
          }
        }}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <div className="flex-1 flex flex-col">
        <Header
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          isSidebarOpen={isSidebarOpen}
        />

        <main className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  )
}
