import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { Plus, TrendingUp, TrendingDown, DollarSign } from 'lucide-react'

const investmentData = [
    { name: 'Ads (LinkedIn)', value: 4500, color: '#0088FE' },
    { name: 'Software Tools', value: 1200, color: '#00C49F' },
    { name: 'Data Provider', value: 800, color: '#FFBB28' },
    { name: 'Outsourcing', value: 2500, color: '#FF8042' },
]

const roiTrend = [
    { month: 'Aug', investment: 5000, return: 12000 },
    { month: 'Sep', investment: 5500, return: 15000 },
    { month: 'Oct', investment: 6000, return: 22000 },
    { month: 'Nov', investment: 9000, return: 35000 },
]

const recentInvestments = [
    { id: 1, concept: "November LinkedIn Campaign", type: "Ads", amount: "€2,500", date: "Nov 01, 2026", roi: "3.5x" },
    { id: 2, concept: "Zoom Pro Licenses", type: "Software", amount: "€200", date: "Nov 03, 2026", roi: "-" },
    { id: 3, concept: "Apollo.io Credits", type: "Data", amount: "€150", date: "Nov 05, 2026", roi: "10x" },
    { id: 4, concept: "Q4 Cold Email Blast", type: "Outsourcing", amount: "€1,200", date: "Nov 10, 2026", roi: "2.1x" },
]

export default function RoiPage() {
    const totalInvestment = investmentData.reduce((acc, curr) => acc + curr.value, 0)
    const totalReturn = 35000 // Mock current return
    const roiPercentage = ((totalReturn - totalInvestment) / totalInvestment * 100).toFixed(1)

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Investment & ROI</h1>
                    <p className="text-muted-foreground">Track expenses and profitability.</p>
                </div>
                <Button className="gap-2"><Plus className="h-4 w-4" /> Add Investment</Button>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-slate-900 text-white border-none">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-slate-300">Total ROI</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold flex items-center gap-2">
                            {roiPercentage}%
                            <TrendingUp className="h-6 w-6 text-green-400" />
                        </div>
                        <p className="text-slate-400 text-sm mt-1">Return on Investment (YTD)</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Invested</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-foreground">€{totalInvestment.toLocaleString()}</div>
                        <p className="text-muted-foreground text-sm mt-1">In current period</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Returned</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-green-600">€{totalReturn.toLocaleString()}</div>
                        <p className="text-muted-foreground text-sm mt-1">Generated Revenue</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Investment Distribution */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Investment Distribution</CardTitle>
                        <CardDescription>Where is the money going?</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px] flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={investmentData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {investmentData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="space-y-2">
                            {investmentData.map((item) => (
                                <div key={item.name} className="flex items-center gap-2 text-sm">
                                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-muted-foreground">{item.name}</span>
                                    <span className="font-bold">€{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* ROI Trend */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Investment vs Return</CardTitle>
                        <CardDescription>Performance over time</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={roiTrend} barGap={0}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                                <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `€${value / 1000}k`} />
                                <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '8px', border: 'none' }} />
                                <Bar dataKey="investment" name="Invested" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="return" name="Returned" fill="#22c55e" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Investment Log */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Investments</CardTitle>
                </CardHeader>
                <div className="p-0 overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                            <tr>
                                <th className="px-6 py-4 font-medium">Concept</th>
                                <th className="px-6 py-4 font-medium">Type</th>
                                <th className="px-6 py-4 font-medium">Date</th>
                                <th className="px-6 py-4 font-medium">Amount</th>
                                <th className="px-6 py-4 font-medium text-right">Est. ROI</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {recentInvestments.map((inv) => (
                                <tr key={inv.id} className="hover:bg-muted/50 transition-colors">
                                    <td className="px-6 py-4 font-medium">{inv.concept}</td>
                                    <td className="px-6 py-4"><span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold text-foreground">{inv.type}</span></td>
                                    <td className="px-6 py-4 text-muted-foreground">{inv.date}</td>
                                    <td className="px-6 py-4 font-bold">{inv.amount}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-blue-600 hover:underline font-medium">{inv.roi}</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    )
}
