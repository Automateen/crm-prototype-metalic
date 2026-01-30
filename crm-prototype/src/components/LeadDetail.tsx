import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Phone, Mail, Calendar, MessageSquare, Plus, Clock, User } from 'lucide-react'

// Mock Interactions Data
const interactions = [
    { id: 1, type: 'Call', date: 'Oct 24, 10:30 AM', agent: 'Young Alaska', result: 'Interesado', notes: 'Discussed pricing tiers. Wants a demo next week.' },
    { id: 2, type: 'Email', date: 'Oct 22, 09:15 AM', agent: 'Young Alaska', result: 'No contesta', notes: 'Sent follow-up regarding proposal.' },
    { id: 3, type: 'Meeting', date: 'Oct 15, 02:00 PM', agent: 'Felix Lee', result: 'Realizada', notes: 'Initial discovery call.' },
]

interface LeadDetailProps {
    lead: any
    isOpen: boolean
    onClose: () => void
}

export function LeadDetail({ lead, isOpen, onClose }: LeadDetailProps) {
    if (!lead) return null

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className="bg-background w-full max-w-3xl h-[80vh] rounded-xl shadow-2xl flex flex-col overflow-hidden relative animate-in fade-in zoom-in-95 duration-200">
                <button onClick={onClose} className="absolute right-4 top-4 text-muted-foreground hover:text-foreground">✕</button>

                {/* Header */}
                <div className="p-6 border-b">
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-2xl font-bold">{lead.name}</h2>
                            <p className="text-muted-foreground">{lead.company}</p>
                        </div>
                        <Badge variant="outline">{lead.status}</Badge>
                    </div>

                    <div className="flex gap-4 mt-4">
                        <Button size="sm" className="gap-2"><Phone className="h-4 w-4" /> Call</Button>
                        <Button size="sm" variant="outline" className="gap-2"><Mail className="h-4 w-4" /> Email</Button>
                        <Button size="sm" variant="outline" className="gap-2"><Calendar className="h-4 w-4" /> Meeting</Button>
                    </div>
                </div>

                <div className="flex-1 overflow-auto p-6 bg-muted/20">
                    <div className="grid grid-cols-3 gap-6">
                        {/* Left Column: Info */}
                        <div className="col-span-1 space-y-4">
                            <Card>
                                <CardContent className="p-4 space-y-3">
                                    <h3 className="font-semibold text-sm text-muted-foreground uppercase">Contact Info</h3>
                                    <div className="flex items-center gap-3 text-sm">
                                        <Mail className="h-4 w-4 text-muted-foreground" />
                                        {lead.email}
                                    </div>
                                    <div className="flex items-center gap-3 text-sm">
                                        <Phone className="h-4 w-4 text-muted-foreground" />
                                        +1 234 567 890
                                    </div>
                                    <div className="flex items-center gap-3 text-sm">
                                        <User className="h-4 w-4 text-muted-foreground" />
                                        {lead.agent} (Agent)
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardContent className="p-4 space-y-3">
                                    <h3 className="font-semibold text-sm text-muted-foreground uppercase">Tags</h3>
                                    <div className="flex flex-wrap gap-2">
                                        <Badge variant="secondary">SaaS</Badge>
                                        <Badge variant="secondary">High Priority</Badge>
                                        <Badge variant="secondary">Q4</Badge>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right Column: Timeline/Interactions */}
                        <div className="col-span-2 space-y-4">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="font-semibold">Activity Timeline</h3>
                                <Button size="sm" variant="ghost">Filter</Button>
                            </div>

                            {/* New Interaction Input */}
                            <Card className="mb-6">
                                <CardContent className="p-3 flex gap-2">
                                    <Input placeholder="Log a note or call..." className="border-none shadow-none focus-visible:ring-0 bg-muted/50" />
                                    <Button size="sm" variant="ghost"><MessageSquare className="h-4 w-4" /></Button>
                                </CardContent>
                            </Card>

                            <div className="space-y-6 relative border-l ml-4 pl-6 pb-4">
                                {interactions.map((interaction) => (
                                    <div key={interaction.id} className="relative">
                                        {/* Timeline dot */}
                                        <div className={`absolute -left-[30px] top-1 h-3 w-3 rounded-full border-2 border-background ${interaction.type === 'Call' ? 'bg-blue-500' :
                                                interaction.type === 'Email' ? 'bg-orange-500' : 'bg-green-500'
                                            }`}></div>

                                        <div className="flex items-center justify-between mb-1">
                                            <span className="font-semibold text-sm flex items-center gap-2">
                                                {interaction.type}
                                                <span className="text-muted-foreground font-normal">• {interaction.agent}</span>
                                            </span>
                                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                <Clock className="h-3 w-3" /> {interaction.date}
                                            </span>
                                        </div>

                                        <div className="bg-card border rounded-lg p-3 text-sm shadow-sm relative">
                                            <p className="mb-2">{interaction.notes}</p>
                                            <Badge variant="secondary" className="text-xs">{interaction.result}</Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
