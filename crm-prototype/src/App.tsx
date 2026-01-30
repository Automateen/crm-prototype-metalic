import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import Dashboard from './pages/Dashboard'
import Leads from './pages/Leads'
import Agents from './pages/Agents'
import CalendarPage from './pages/Calendar'
import RoiPage from './pages/Roi'

function App() {
    const [currentView, setCurrentView] = useState('dashboard')

    const renderContent = () => {
        switch (currentView) {
            case 'dashboard': return <Dashboard />
            case 'leads': return <Leads />
            case 'agents': return <Agents />
            case 'calendar': return <CalendarPage />
            case 'roi': return <RoiPage />
            default: return <Dashboard />
        }
    }

    return (
        <div className="flex h-screen bg-muted/30 overflow-hidden font-sans text-foreground">
            <Sidebar currentView={currentView} onViewChange={setCurrentView} />
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                <Header />
                <main className="flex-1 overflow-auto">
                    {renderContent()}
                </main>
            </div>
        </div>
    )
}

export default App
