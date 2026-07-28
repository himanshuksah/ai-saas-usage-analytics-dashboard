import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, Calendar, CreditCard, Activity } from "lucide-react"

export default function UserProfile() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                        User Profile
                    </h1>
                </div>
                <div className="flex gap-2">
                    <Button variant="destructive">Suspend User</Button>
                    <Button>Reset Password</Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-2">
                    <CardHeader className="items-center text-center">
                        <div className="h-24 w-24 rounded-full bg-slate-100 flex items-center justify-center text-3xl font-bold text-slate-500 mb-4 dark:bg-slate-800 dark:text-slate-400">
                            JD
                        </div>
                        <CardTitle className="text-xl">John Doe</CardTitle>
                        <CardDescription>john.doe@example.com</CardDescription>
                        <div className="mt-4 flex flex-wrap justify-center gap-2">
                            <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                                Pro Plan
                            </span>
                            <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
                                Active
                            </span>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4 text-sm mt-4">
                            <div className="flex items-center">
                                <Calendar className="mr-2 h-4 w-4 text-slate-500" />
                                <span className="text-slate-500 dark:text-slate-400">Joined: Jan 12, 2024</span>
                            </div>
                            <div className="flex items-center">
                                <MapPin className="mr-2 h-4 w-4 text-slate-500" />
                                <span className="text-slate-500 dark:text-slate-400">San Francisco, CA</span>
                            </div>
                            <div className="flex items-center">
                                <CreditCard className="mr-2 h-4 w-4 text-slate-500" />
                                <span className="text-slate-500 dark:text-slate-400">Mastercard ending 4242</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="col-span-5">
                    <Tabs defaultValue="overview" className="w-full">
                        <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
                            <TabsTrigger value="overview">Overview</TabsTrigger>
                            <TabsTrigger value="activity">Activity</TabsTrigger>
                            <TabsTrigger value="settings">Edit Profile</TabsTrigger>
                        </TabsList>
                        <TabsContent value="overview" className="space-y-4 mt-4">
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                        <CardTitle className="text-sm font-medium">Credits Remaining</CardTitle>
                                        <Activity className="h-4 w-4 text-slate-500" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">450</div>
                                        <p className="text-xs text-slate-500">of 1,000 monthly credits</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                        <CardTitle className="text-sm font-medium">API Calls</CardTitle>
                                        <Activity className="h-4 w-4 text-slate-500" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">12.5k</div>
                                        <p className="text-xs text-slate-500">Lifetime requests</p>
                                    </CardContent>
                                </Card>
                            </div>
                            <Card>
                                <CardHeader>
                                    <CardTitle>Usage History</CardTitle>
                                    <CardDescription>Recent credit usage breakdown.</CardDescription>
                                </CardHeader>
                                <CardContent className="h-[200px] flex items-center justify-center bg-slate-50 dark:bg-slate-900 rounded-md">
                                    Graph Placeholder
                                </CardContent>
                            </Card>
                        </TabsContent>
                        <TabsContent value="activity" className="mt-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Recent Activity</CardTitle>
                                    <CardDescription>Login logs and actions performed.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-slate-500">Coming soon...</p>
                                </CardContent>
                            </Card>
                        </TabsContent>
                        <TabsContent value="settings" className="mt-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Account Details</CardTitle>
                                    <CardDescription>Update user information.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">First Name</label>
                                            <Input defaultValue="John" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Last Name</label>
                                            <Input defaultValue="Doe" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Email</label>
                                        <Input defaultValue="john.doe@example.com" />
                                    </div>
                                    <Button>Save Changes</Button>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    )
}
