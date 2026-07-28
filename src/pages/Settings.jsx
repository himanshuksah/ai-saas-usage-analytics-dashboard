import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"

export default function Settings() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    Settings
                </h1>
                <p className="text-slate-500 dark:text-slate-400">
                    Manage your application settings.
                </p>
            </div>

            <Tabs defaultValue="general" className="w-full">
                <TabsList className="grid w-full grid-cols-4 lg:w-[400px]">
                    <TabsTrigger value="general">General</TabsTrigger>
                    <TabsTrigger value="security">Security</TabsTrigger>
                    <TabsTrigger value="api">API</TabsTrigger>
                    <TabsTrigger value="notifications">Notify</TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="space-y-4 mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Branding</CardTitle>
                            <CardDescription>Customize your workspace appearance.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Workspace Name</label>
                                <Input defaultValue="My Awesome SaaS" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Support Email</label>
                                <Input defaultValue="support@example.com" />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button onClick={() => toast.success("Profile updated successfully")}>Save Changes</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>

                <TabsContent value="security" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Security Settings</CardTitle>
                            <CardDescription>Configure security preferences.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center space-x-2">
                                <Checkbox id="2fa" />
                                <label htmlFor="2fa" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                    Enable Two-Factor Authentication
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="session" defaultChecked />
                                <label htmlFor="session" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                    Force session logout on password change
                                </label>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button>Update Security</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>

                <TabsContent value="api" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>API Keys</CardTitle>
                            <CardDescription>Manage your API usage keys.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Secret Key</label>
                                <div className="flex gap-2">
                                    <Input type="password" value="sk_live_51J...********************" readOnly />
                                    <Button variant="outline">Reveal</Button>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Publishable Key</label>
                                <div className="flex gap-2">
                                    <Input value="pk_live_51J...********************" readOnly />
                                    <Button variant="outline">Copy</Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="notifications" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Email Notifications</CardTitle>
                            <CardDescription>Choose what we email you about.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center space-x-2">
                                <Checkbox id="marketing" />
                                <label htmlFor="marketing" className="text-sm font-medium leading-none">
                                    Marketing emails
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="social" defaultChecked />
                                <label htmlFor="social" className="text-sm font-medium leading-none">
                                    Social updates (new followers, mentions)
                                </label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="security" defaultChecked />
                                <label htmlFor="security" className="text-sm font-medium leading-none">
                                    Security alerts
                                </label>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button>Save Preferences</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
