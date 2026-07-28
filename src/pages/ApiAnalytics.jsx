import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { OverviewChart } from "@/components/dashboard/OverviewChart" // Reusing main chart
import { UsagePieChart } from "@/components/analytics/UsagePieChart"
import { ApiLogTable } from "@/components/analytics/ApiLogTable"
import { Activity, CheckCircle, AlertOctagon, Zap } from "lucide-react"

export default function ApiAnalytics() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                        API Analytics
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">
                        Monitor API usage, performance, and error rates.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">Past 24 Hours</Button>
                    <Button variant="outline">Past 7 Days</Button>
                    <Button>Past 30 Days</Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
                        <Activity className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2.4M</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">+10.1% from last month</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-emerald-600">99.8%</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Target: 99.9%</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Error Rate</CardTitle>
                        <AlertOctagon className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">0.12%</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">-0.05% from last week</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg Latency</CardTitle>
                        <Zap className="h-4 w-4 text-amber-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">124ms</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Global average</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Request Volume</CardTitle>
                        <CardDescription>Requests per day</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <OverviewChart />
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Status Breakdown</CardTitle>
                        <CardDescription>Response status codes distribution</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <UsagePieChart />
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Error Logs</CardTitle>
                    <CardDescription>Latest failed or slow requests</CardDescription>
                </CardHeader>
                <CardContent>
                    <ApiLogTable />
                </CardContent>
            </Card>
        </div>
    )
}
