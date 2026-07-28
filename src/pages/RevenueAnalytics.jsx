import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RevenueChart } from "@/components/dashboard/RevenueChart"
import { TrendingUp, CreditCard, DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const transactions = [
    { id: "INV-001", amount: "$120.00", status: "Paid", date: "Apr 23, 2024", method: "Credit Card" },
    { id: "INV-002", amount: "$450.00", status: "Pending", date: "Apr 22, 2024", method: "PayPal" },
    { id: "INV-003", amount: "$60.00", status: "Paid", date: "Apr 20, 2024", method: "Credit Card" },
    { id: "INV-004", amount: "$120.00", status: "Failed", date: "Apr 18, 2024", method: "Credit Card" },
    { id: "INV-005", amount: "$900.00", status: "Paid", date: "Apr 15, 2024", method: "Wire Transfer" },
]

export default function RevenueAnalytics() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                        Revenue Analytics
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">
                        Track MRR, ARR, and financial health.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">Export CSV</Button>
                    <Button>Download Report</Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-emerald-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$45,231</div>
                        <p className="flex items-center text-xs text-emerald-600">
                            <ArrowUpRight className="mr-1 h-3 w-3" /> +20.1%
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">MRR</CardTitle>
                        <TrendingUp className="h-4 w-4 text-primary-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$38,400</div>
                        <p className="flex items-center text-xs text-emerald-600">
                            <ArrowUpRight className="mr-1 h-3 w-3" /> +8.2%
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Churn Rate</CardTitle>
                        <ArrowDownRight className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">2.4%</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">+0.4% from last month</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">ARPU</CardTitle>
                        <CreditCard className="h-4 w-4 text-amber-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$89.00</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Average Revenue Per User</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
                <Card className="col-span-2">
                    <CardHeader>
                        <CardTitle>Revenue Overview</CardTitle>
                        <CardDescription>Monthly revenue performance</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <RevenueChart />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Transactions</CardTitle>
                        <CardDescription>Latest payments received</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>ID</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                    <TableHead className="text-right">Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactions.map((t) => (
                                    <TableRow key={t.id}>
                                        <TableCell className="font-medium text-xs">{t.id}</TableCell>
                                        <TableCell className="text-right text-xs">{t.amount}</TableCell>
                                        <TableCell className="text-right">
                                            <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-medium ${t.status === 'Paid' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300' :
                                                    t.status === 'Pending' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300' :
                                                        'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
                                                }`}>
                                                {t.status}
                                            </span>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
