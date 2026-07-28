import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Plus, Trash, Copy } from "lucide-react"

const tokens = [
    { id: "tk_live_XyZ123...", name: "Production API Key", created: "Jan 12, 2024", lastUsed: "Just now" },
    { id: "tk_test_AbC456...", name: "Development Key", created: "Feb 04, 2024", lastUsed: "2 days ago" },
]

export default function TokenManagement() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                        Token Management
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">
                        Manage your API access tokens and credits.
                    </p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Generate New Token
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Credit Balance</CardTitle>
                        <CardDescription>Available AI processing credits.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold mb-2">4,250</div>
                        <p className="text-sm text-slate-500">Credits will reset on May 01, 2024.</p>
                        <div className="mt-4 h-2 w-full bg-slate-100 rounded-full overflow-hidden dark:bg-slate-800">
                            <div className="h-full bg-primary-600 w-[65%]"></div>
                        </div>
                        <p className="text-xs text-right mt-1 text-slate-500">65% used</p>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full">Buy More Credits</Button>
                    </CardFooter>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Monthly Usage Limit</CardTitle>
                        <CardDescription>Set hard limits to control costs.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Spending Limit ($)</label>
                            <Input defaultValue="100.00" />
                        </div>
                        <p className="text-xs text-slate-500">We will notify you when 80% usage is reached.</p>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full">Update Limits</Button>
                    </CardFooter>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Active Tokens</CardTitle>
                    <CardDescription>Manage your secret keys.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Token Fragment</TableHead>
                                <TableHead>Created</TableHead>
                                <TableHead>Last Used</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {tokens.map((token) => (
                                <TableRow key={token.id}>
                                    <TableCell className="font-medium">{token.name}</TableCell>
                                    <TableCell className="font-mono text-xs">{token.id}</TableCell>
                                    <TableCell>{token.created}</TableCell>
                                    <TableCell>{token.lastUsed}</TableCell>
                                    <TableCell className="text-right flex justify-end gap-2">
                                        <Button variant="ghost" size="icon"><Copy className="h-4 w-4" /></Button>
                                        <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"><Trash className="h-4 w-4" /></Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
