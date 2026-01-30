import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Phone, Mail, Award, TrendingUp } from 'lucide-react'

const agents = [
    { id: 1, name: "Young Alaska", role: "Sales Manager", calls: 145, sales: 24, revenue: "€12,500", status: "Active" },
    { id: 2, name: "Felix Lee", role: "SDR", calls: 342, sales: 12, revenue: "€4,200", status: "Active" },
    { id: 3, name: "Chris Evans", role: "Account Executive", calls: 89, sales: 15, revenue: "€8,900", status: "On Leave" },
]

export default function Agents() {
    return (
        <div className="p-8 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Agents Performance</h1>
                    <p className="text-muted-foreground">Track your team's metrics and KPIs.</p>
                </div>
                <Button>+ Add Agent</Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {agents.map((agent) => (
                    <Card key={agent.id} className="overflow-hidden">
                        <div className="bg-muted/30 p-6 flex flex-col items-center border-b">
                            <div className="h-20 w-20 rounded-full bg-white p-1 shadow-sm mb-4">
                                <img
                                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${agent.name}`}
                                    alt={agent.name}
                                    className="h-full w-full rounded-full"
                                />
                            </div>
                            <h3 className="text-xl font-bold text-center">{agent.name}</h3>
                            <p className="text-sm text-muted-foreground text-center mb-2">{agent.role}</p>
                            <Badge variant={agent.status === 'Active' ? 'success' : 'secondary' as any}>{agent.status}</Badge>
                        </div>
                        <CardContent className="p-6 grid gap-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Phone className="h-4 w-4" /> Calls
                                </div>
                                <span className="font-bold">{agent.calls}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Mail className="h-4 w-4" /> Emails
                                </div>
                                <span className="font-bold">842</span>
                            </div>
                            <div className="pt-2 border-t flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Award className="h-4 w-4 text-orange-500" /> Sales
                                </div>
                                <span className="font-bold">{agent.sales}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <TrendingUp className="h-4 w-4 text-green-500" /> Revenue
                                </div>
                                <span className="font-bold text-green-600">{agent.revenue}</span>
                            </div>

                            <Button className="w-full mt-2" variant="outline">View Full Report</Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
