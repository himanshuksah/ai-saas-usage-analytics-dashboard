import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

const logs = [
    { id: 1, endpoint: "/api/v1/generate", method: "POST", status: 200, latency: "120ms", time: "2 mins ago" },
    { id: 2, endpoint: "/api/v1/users", method: "GET", status: 200, latency: "45ms", time: "5 mins ago" },
    { id: 3, endpoint: "/api/v1/payments", method: "POST", status: 402, latency: "80ms", time: "12 mins ago" },
    { id: 4, endpoint: "/api/v1/generate", method: "POST", status: 500, latency: "230ms", time: "15 mins ago" },
    { id: 5, endpoint: "/api/v1/auth/login", method: "POST", status: 200, latency: "90ms", time: "22 mins ago" },
]

export function ApiLogTable() {
    return (
        <div className="rounded-md border border-slate-200 bg-white shadow-sm dark:border-dark-border dark:bg-dark-card">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Endpoint</TableHead>
                        <TableHead>Method</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Latency</TableHead>
                        <TableHead className="text-right">Time</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {logs.map((log) => (
                        <TableRow key={log.id}>
                            <TableCell className="font-medium text-slate-700 dark:text-slate-200">{log.endpoint}</TableCell>
                            <TableCell>
                                <span className={`text-xs font-bold px-2 py-1 rounded ${log.method === 'GET' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                                        log.method === 'POST' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                            'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                                    }`}>
                                    {log.method}
                                </span>
                            </TableCell>
                            <TableCell>
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${log.status >= 200 && log.status < 300 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300' :
                                        log.status >= 400 && log.status < 500 ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300' :
                                            'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
                                    }`}>
                                    {log.status}
                                </span>
                            </TableCell>
                            <TableCell className="text-slate-600 dark:text-slate-400">{log.latency}</TableCell>
                            <TableCell className="text-right text-slate-500 text-xs">{log.time}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
