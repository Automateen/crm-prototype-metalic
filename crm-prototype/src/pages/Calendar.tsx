import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ChevronLeft, ChevronRight, Video, Phone, Users, Plus, Clock } from 'lucide-react'

const meetings = [
    { id: 1, title: "Demo with TechFlow", time: "10:00 AM - 11:00 AM", type: "Zoom", lead: "Maria Garcia", agent: "Young Alaska", status: "Confirmada", day: 15 },
    { id: 2, title: "Follow up call", time: "02:00 PM - 02:30 PM", type: "Phone", lead: "John Smith", agent: "Felix Lee", status: "Realizada", day: 15 },
    { id: 3, title: "Contract Negotiation", time: "11:00 AM - 12:00 PM", type: "Meet", lead: "Sarah Connor", agent: "Young Alaska", status: "Agendada", day: 16 },
    { id: 4, title: "Intro Call", time: "09:00 AM - 09:30 AM", type: "Phone", lead: "New Lead", agent: "Young Alaska", status: "Agendada", day: 17 },
    { id: 5, title: "Q3 Strategy Review", time: "04:00 PM - 05:00 PM", type: "In-person", lead: "Internal", agent: "Team", status: "Agendada", day: 18 },
]

const days = [
    { date: 14, day: "Mon" },
    { date: 15, day: "Tue", isToday: true },
    { date: 16, day: "Wed" },
    { date: 17, day: "Thu" },
    { date: 18, day: "Fri" },
    { date: 19, day: "Sat" },
    { date: 20, day: "Sun" },
]

export default function CalendarPage() {
    const [selectedDay, setSelectedDay] = useState(15)

    return (
        <div className="p-8 space-y-6 h-full flex flex-col">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Calendar</h1>
                    <p className="text-muted-foreground">Manage your meetings and events.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="icon"><ChevronLeft className="h-4 w-4" /></Button>
                    <Button variant="outline">October 2026</Button>
                    <Button variant="outline" size="icon"><ChevronRight className="h-4 w-4" /></Button>
                    <Button><Plus className="h-4 w-4 mr-2" /> New Event</Button>
                </div>
            </div>

            <div className="grid grid-cols-7 gap-4 mb-4">
                {days.map((item) => (
                    <div
                        key={item.date}
                        onClick={() => setSelectedDay(item.date)}
                        className={`
              flex flex-col items-center justify-center p-4 rounded-xl cursor-pointer border transition-all
              ${item.date === selectedDay
                                ? 'bg-primary text-primary-foreground border-primary'
                                : 'bg-card hover:border-primary/50'}
              ${item.isToday ? 'ring-2 ring-primary ring-offset-2' : ''}
            `}
                    >
                        <span className="text-xs font-medium uppercase opacity-80">{item.day}</span>
                        <span className="text-2xl font-bold">{item.date}</span>
                    </div>
                ))}
            </div>

            <div className="flex-1 overflow-auto space-y-4">
                <h3 className="font-semibold text-lg">Schedule for Oct {selectedDay}</h3>

                <div className="space-y-3">
                    {meetings.filter(m => m.day === selectedDay).length === 0 && (
                        <div className="text-center p-12 text-muted-foreground border-2 border-dashed rounded-xl">
                            No meetings scheduled for this day.
                        </div>
                    )}

                    {meetings.filter(m => m.day === selectedDay).map((meeting) => (
                        <Card key={meeting.id} className="flex items-center p-4 gap-4 hover:shadow-md transition-shadow">
                            <div className="flex flex-col items-center justify-center h-16 w-16 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                                {meeting.type === 'Zoom' || meeting.type === 'Meet' ? <Video className="h-6 w-6" /> :
                                    meeting.type === 'Phone' ? <Phone className="h-6 w-6" /> : <Users className="h-6 w-6" />}
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                    <h4 className="font-bold text-lg">{meeting.title}</h4>
                                    <Badge variant={meeting.status === 'Confirmada' ? 'success' : meeting.status === 'Realizada' ? 'secondary' : 'default' as any}>
                                        {meeting.status}
                                    </Badge>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {meeting.time}</span>
                                    <span className="flex items-center gap-1"><Users className="h-3 w-3" /> With {meeting.lead}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm">Reschedule</Button>
                                <Button size="sm">Join</Button>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Upcoming meetings preview */}
                <div className="mt-8">
                    <h3 className="font-semibold text-lg mb-4 text-muted-foreground">Upcoming</h3>
                    {meetings.filter(m => m.day > selectedDay).map((meeting) => (
                        <div key={meeting.id} className="flex items-center gap-4 py-3 border-b last:border-0 opacity-70">
                            <div className="w-12 text-center text-sm font-bold text-muted-foreground">Oct {meeting.day}</div>
                            <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                            <div className="flex-1 font-medium">{meeting.title}</div>
                            <div className="text-sm text-muted-foreground">{meeting.time}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
