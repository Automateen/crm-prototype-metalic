import {
    LayouDashboard,
    Users,
    Phone,
    Calendar,
    PieChart,
    Settings,
    HelpCircle,
    Inbox,
    Ticket
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "./ui/button"

export type NavItem = {
    label: string
    icon: React.ElementType
    id: string
}

const navItems: NavItem[] = [
    { label: "Dashboard", icon: LayouDashboard, id: "dashboard" },
    { label: "Leads", icon: Users, id: "leads" },
    { label: "Agentes", icon: Phone, id: "agents" },
    { label: "Calendario", icon: Calendar, id: "calendar" },
    { label: "ROI & Inversión", icon: PieChart, id: "roi" },
]

interface SidebarProps {
    currentView: string
    onViewChange: (view: string) => void
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
    return (
        <div className="flex h-screen flex-col justify-between border-r bg-card w-64 p-4">
            <div>
                <div className="flex items-center gap-2 px-2 py-4 mb-6">
                    <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                        <span className="text-primary-foreground font-bold text-lg">M</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight">Metalic CRM</span>
                </div>

                <div className="space-y-1">
                    <p className="px-2 text-xs font-semibold text-muted-foreground mb-2 mt-4">MAIN</p>
                    {navItems.map((item) => (
                        <Button
                            key={item.id}
                            variant={currentView === item.id ? "secondary" : "ghost"}
                            className={cn(
                                "w-full justify-start gap-3",
                                currentView === item.id ? "text-primary font-medium" : "text-muted-foreground"
                            )}
                            onClick={() => onViewChange(item.id)}
                        >
                            <item.icon className="h-4 w-4" />
                            {item.label}
                        </Button>
                    ))}

                    <p className="px-2 text-xs font-semibold text-muted-foreground mb-2 mt-8">TOOLS</p>
                    <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground">
                        <Inbox className="h-4 w-4" /> Inbox
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground">
                        <Ticket className="h-4 w-4" /> Tickets
                    </Button>
                </div>
            </div>

            <div className="space-y-1">
                <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground">
                    <Settings className="h-4 w-4" /> Settings
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground">
                    <HelpCircle className="h-4 w-4" /> Help & Support
                </Button>

                <div className="mt-4 p-4 rounded-xl bg-blue-50 dark:bg-slate-800 border-blue-100 dark:border-slate-700 border">
                    <h4 className="font-semibold text-sm mb-1">Pro Mode</h4>
                    <p className="text-xs text-muted-foreground mb-3">Upgrade for advanced analytics.</p>
                    <Button size="sm" className="w-full bg-white text-primary hover:bg-white/90 shadow-sm border">Upgrade</Button>
                </div>
            </div>
        </div>
    )
}
