import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, Filter, Phone, Mail, MoreHorizontal, MessageSquare } from 'lucide-react'
import { LeadDetail } from '@/components/LeadDetail'

// Mock Data
const leadsData = [
    { id: 1, name: "Maria Garcia", company: "TechFlow", email: "maria@techflow.com", status: "Nuevo", priority: "Alta", lastContact: "2 days ago", agent: "Young Alaska" },
    { id: 2, name: "John Smith", company: "Innovate Inc", email: "john@innovate.com", status: "Contactado", priority: "Media", lastContact: "1 week ago", agent: "Felix Lee" },
    { id: 3, name: "Sarah Connor", company: "Skynet", email: "sarah@skynet.com", status: "Interesado", priority: "Alta", lastContact: "Yesterday", agent: "Young Alaska" },
    { id: 4, name: "Kyle Reese", company: "Resistance", email: "kyle@resistance.org", status: "Cliente", priority: "Baja", lastContact: "Today", agent: "Felix Lee" },
    { id: 5, name: "Ellen Ripley", company: "Weyland-Yutani", email: "ripley@weyland.com", status: "No Interesado", priority: "Media", lastContact: "3 days ago", agent: "Young Alaska" },
]

export default function Leads() {
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedLead, setSelectedLead] = useState<any>(null)

    const filteredLeads = leadsData.filter(lead =>
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.company.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'Nuevo': return 'default'
            case 'Cliente': return 'success'
            case 'Interesado': return 'warning'
            case 'No Interesado': return 'destructive'
            default: return 'secondary'
        }
    }

    return (
        <div className="p-8 space-y-6">
            <LeadDetail lead={selectedLead} isOpen={!!selectedLead} onClose={() => setSelectedLead(null)} />

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
                    <p className="text-muted-foreground">Manage your prospects and opportunities.</p>
                </div>
                <Button>+ New Lead</Button>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search leads..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Button variant="outline" className="gap-2">
                    <Filter className="h-4 w-4" /> Filter
                </Button>

