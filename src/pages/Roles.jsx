import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Shield, Plus } from "lucide-react"

const roles = [
    {
        name: "Super Admin",
        description: "Full access to all features.",
        users: 2,
        permissions: { read: true, write: true, delete: true, manageUsers: true, manageBilling: true }
    },
    {
        name: "Admin",
        description: "Can manage users and view analytics.",
        users: 5,
        permissions: { read: true, write: true, delete: false, manageUsers: true, manageBilling: false }
    },
    {
        name: "Support",
        description: "Can view user data for support.",
        users: 8,
        permissions: { read: true, write: false, delete: false, manageUsers: false, manageBilling: false }
    },
    {
        name: "Viewer",
        description: "Read-only access.",
        users: 15,
        permissions: { read: true, write: false, delete: false, manageUsers: false, manageBilling: false }
    }
]

export default function Roles() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                        Roles & Permissions
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">
                        Manage access levels and permissions.
                    </p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Create Role
                </Button>
            </div>

            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Role Management</CardTitle>
                        <CardDescription>Define what each role can do.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Role Name</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead className="text-center">Users</TableHead>
                                    <TableHead className="text-center">Read</TableHead>
                                    <TableHead className="text-center">Write</TableHead>
                                    <TableHead className="text-center">Delete</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {roles.map((role) => (
                                    <TableRow key={role.name}>
                                        <TableCell className="font-medium">
                                            <div className="flex items-center gap-2">
                                                <Shield className="h-4 w-4 text-slate-500" />
                                                {role.name}
                                            </div>
                                        </TableCell>
                                        <TableCell>{role.description}</TableCell>
                                        <TableCell className="text-center">{role.users}</TableCell>
                                        <TableCell className="text-center">
                                            <Checkbox checked={role.permissions.read} disabled />
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <Checkbox checked={role.permissions.write} disabled />
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <Checkbox checked={role.permissions.delete} disabled />
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="sm">Edit</Button>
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
