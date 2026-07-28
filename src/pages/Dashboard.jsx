import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Users, Activity, CreditCard, AlertTriangle, CheckCircle, Server, RefreshCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { OverviewChart } from "@/components/dashboard/OverviewChart"
import { RevenueChart } from "@/components/dashboard/RevenueChart"
import { RecentActivity } from "@/components/dashboard/RecentActivity"
import { SubscriptionPieChart } from "@/components/dashboard/SubscriptionPieChart"
import { Link } from "react-router-dom"
import { toast } from "sonner"

export default function Dashboard() {
    const [isRefreshing, setIsRefreshing] = useState(false)

    const handleRefresh = () => {
        setIsRefreshing(true)
        // Simulate data fetching
        setTimeout(() => {
            setIsRefreshing(false)
            toast.success("Dashboard data updated")
        }, 1500)
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    Dashboard
                </h1>
                <div className="flex items-center gap-2">
                    <Button variant="outline">Download Report</Button>
                    <Button onClick={handleRefresh} disabled={isRefreshing}>
                        <RefreshCcw className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                        {isRefreshing ? "Refreshing..." : "Refresh Data"}
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {/* Stats Cards Links */}
                <Link to="/users">
                    <Card className="hover:border-primary-200 dark:hover:border-primary-800 cursor-pointer">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                            <Users className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">12,345</div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">+12% from last month</p>
                        </CardContent>
                    </Card>
                </Link>

                <Link to="/api-analytics">
                    <Card className="hover:border-primary-200 dark:hover:border-primary-800 cursor-pointer">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">API Requests</CardTitle>
                            <Activity className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">1.2M</div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">+4% from yesterday</p>
                        </CardContent>
                    </Card>
                </Link>

                <Link to="/revenue">
                    <Card className="hover:border-primary-200 dark:hover:border-primary-800 cursor-pointer">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                            <CreditCard className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">$45,231</div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">+20% from last month</p>
                        </CardContent>
                    </Card>
                </Link>

                <Link to="/logs">
                    <Card className="hover:border-primary-200 dark:hover:border-primary-800 cursor-pointer">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">System Status</CardTitle>
                            <CheckCircle className="h-4 w-4 text-emerald-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-emerald-600">Operational</div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">All systems normal</p>
                        </CardContent>
                    </Card>
                </Link>
            </div>

            {/* Charts Section Placeholder */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>API Usage Over Time</CardTitle>
                        <CardDescription>Daily API calls for the current month</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <OverviewChart />
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>Latest user actions and alerts</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <RecentActivity />
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Revenue Analytics</CardTitle>
                        <CardDescription>Monthly revenue breakdown</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <RevenueChart />
                    </CardContent>
                </Card>
                <Card className="col-span-4">
                    {/* Placeholder for another chart or widget */}
                    <CardHeader>
                        <CardTitle>Active Subscriptions</CardTitle>
                        <CardDescription>Plan distribution among active users</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <SubscriptionPieChart />
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
