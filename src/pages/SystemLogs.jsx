import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Filter, AlertTriangle, Shield, User, FileText } from "lucide-react"

const logs = [
    { id: "LOG-001", event: "User Login Failed", user: "unknown@ip-address", type: "Security", status: "Warning", time: "2 mins ago" },
    { id: "LOG-002", event: "API Key Created", user: "john.doe@example.com", type: "Admin", status: "Success", time: "15 mins ago" },
    { id: "LOG-003", event: "Subscription Upgraded", user: "alice.smith@example.com", type: "Billing", status: "Success", time: "1 hour ago" },
    { id: "LOG-004", event: "Database Backup", user: "System", type: "System", status: "Success", time: "3 hours ago" },
    { id: "LOG-005", event: "Rate Limit Exceeded", user: "bob.johnson@example.com", type: "API", status: "Error", time: "5 hours ago" },
]

export default function SystemLogs() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    System Logs
                </h1>
                <p className="text-slate-500 dark:text-slate-400">
                    Audit trails and system activities.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                            <Input placeholder="Search logs..." className="pl-9" />
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Filter</Button>
                            <Button variant="outline">Export Logs</Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Event</TableHead>
                                <TableHead>User</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Time</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {logs.map((log) => (
                                <TableRow key={log.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-2">
                                            {log.status === 'Warning' ? <AlertTriangle className="h-4 w-4 text-amber-500" /> :
                                                log.status === 'Error' ? <AlertTriangle className="h-4 w-4 text-red-500" /> :
                                                    <FileText className="h-4 w-4 text-slate-500" />}
                                            {log.event}
                                        </div>
                                    </TableCell>
                                    <TableCell>{log.user}</TableCell>
                                    <TableCell>
                                        <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                            {log.type}
                                        </span>
                                    </TableCell>
                                    <TableCell>
                                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${log.status === 'Success' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300' :
                                            log.status === 'Warning' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300' :
                                                'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
                                            }`}>
                                            {log.status}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right text-xs text-slate-500">{log.time}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
