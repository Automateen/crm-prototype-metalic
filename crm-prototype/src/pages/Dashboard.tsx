import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar
} from 'recharts'
import { ArrowUpRight, ArrowDownRight, Users, Mail, Phone, CalendarCheck } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const revenueData = [
    { name: '21 Oct', value: 2000 },
    { name: '25 Oct', value: 3500 },
    { name: '30 Oct', value: 2800 },
    { name: '5 Nov', value: 4500 },
    { name: '10 Nov', value: 3800 },
    { name: '15 Nov', value: 5200 },
    { name: '18 Nov', value: 1815 },
    { name: '21 Nov', value: 2400 },
]

const ticketData = [
    { name: 'Jan', created: 400, solved: 240 },
    { name: 'Feb', created: 300, solved: 139 },
    { name: 'Mar', created: 200, solved: 980 },
    { name: 'Apr', created: 278, solved: 390 },
    { name: 'May', created: 189, solved: 480 },
    { name: 'Jun', created: 239, solved: 380 },
    { name: 'Jul', created: 349, solved: 430 },
]

export default function Dashboard() {
    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <div className="flex gap-2">
                    <Button variant="outline">21 Oct - 21 Nov</Button>
                    <Button>Export CSV</Button>
                </div>
            </div>

            {/* Scorecards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Product Revenue</CardTitle>
                        <div className="h-4 w-4 text-muted-foreground">€</div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">€4,250</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-green-500 bg-green-100 dark:bg-green-900/20 px-1 rounded mr-1 flex items-center">
                                +8% <ArrowUpRight className="h-3 w-3 ml-0.5" />
                            </span>
                            +€1,245 Revenue
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Deals</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">1,625</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-red-500 bg-red-100 dark:bg-red-900/20 px-1 rounded mr-1 flex items-center">
                                -5% <ArrowDownRight className="h-3 w-3 ml-0.5" />
                            </span>
                            +842 Deals
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Created Tickets</CardTitle>
                        <Mail className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">3,452</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-green-500 bg-green-100 dark:bg-green-900/20 px-1 rounded mr-1 flex items-center">
                                +16% <ArrowUpRight className="h-3 w-3 ml-0.5" />
                            </span>
                            +1,023 Tickets
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Average Reply</CardTitle>
                        <Phone className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">8:02</div>
                        <p className="text-xs text-muted-foreground flex items-center mt-1">
                            <span className="text-green-500 bg-green-100 dark:bg-green-900/20 px-1 rounded mr-1 flex items-center">
                                +4% <ArrowUpRight className="h-3 w-3 ml-0.5" />
                            </span>
                            +0:40 Faster
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Charts Section */}
            <div className="grid gap-4 md:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Total Revenue</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={revenueData}>
                                    <defs>
                                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `€${value}`} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Avg. Ticket Created</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={ticketData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '8px', border: 'none' }} />
                                    <Bar dataKey="created" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="solved" fill="#93c5fd" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="col-span-3 p-6 bg-gradient-to-r from-blue-600 to-blue-400 rounded-xl text-white relative overflow-hidden">
                    {/* Decorative abstract shape */}
                    <div className="absolute right-0 top-0 h-full w-1/3 bg-white/10 transform skew-x-12 translate-x-12"></div>

                    <h3 className="text-xl font-bold relative z-10">Pro Mode</h3>
                    <p className="text-blue-50 relative z-10 mb-4 max-w-md">Upgrade now to unlock all features you need for advanced analytics and reporting.</p>
                    <Button variant="secondary" className="relative z-10">Unlock Now &rarr;</Button>
                </div>
            </div>
        </div>
    )
}
