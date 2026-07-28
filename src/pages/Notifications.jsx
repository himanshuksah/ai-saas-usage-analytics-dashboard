import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, Info, AlertTriangle, CheckCircle, X } from "lucide-react"

const notifications = [
    { id: 1, title: "System Scheduled Maintenance", message: "We will be undergoing maintenance on Saturday at 2:00 AM UTC. Expected downtime is 30 minutes.", type: "info", time: "2 hours ago", read: false },
    { id: 2, title: "Payment Failed", message: "Your recent payment of $29.00 for the Pro Plan failed. Please update your payment method.", type: "error", time: "1 day ago", read: false },
    { id: 3, title: "New Feature Alert: Dark Mode", message: "You can now switch between light and dark themes in settings!", type: "success", time: "3 days ago", read: true },
    { id: 4, title: "Usage Limit Reached", message: "You have reached 80% of your API request limit for this month.", type: "warning", time: "5 days ago", read: true },
]

export default function Notifications() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                        Notifications
                    </h1>
                </div>
                <Button variant="outline">
                    Mark all as read
                </Button>
            </div>

            <div className="grid gap-4">
                {notifications.map((note) => (
                    <Card key={note.id} className={note.read ? 'opacity-70' : 'border-l-4 border-l-primary-500'}>
                        <CardContent className="p-6 flex gap-4 items-start">
                            <div className={`mt-1 h-8 w-8 rounded-full flex items-center justify-center shrink-0 
                           ${note.type === 'info' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30' :
                                    note.type === 'error' ? 'bg-red-100 text-red-600 dark:bg-red-900/30' :
                                        note.type === 'warning' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30' :
                                            'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30'}`}>
                                {note.type === 'info' ? <Info className="h-4 w-4" /> :
                                    note.type === 'error' ? <AlertTriangle className="h-4 w-4" /> :
                                        note.type === 'warning' ? <Bell className="h-4 w-4" /> :
                                            <CheckCircle className="h-4 w-4" />}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-semibold text-slate-900 dark:text-slate-100">{note.title}</h3>
                                    <span className="text-xs text-slate-500 whitespace-nowrap ml-4">{note.time}</span>
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{note.message}</p>
                            </div>
                            {!note.read && (
                                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full self-start">
                                    <X className="h-3 w-3" />
                                </Button>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
