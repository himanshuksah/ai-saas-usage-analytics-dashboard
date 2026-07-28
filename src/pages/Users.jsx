import { useState, useMemo, useEffect } from "react"
import { AuthStorage } from "@/auth/auth.storage"
import { Link } from "react-router-dom"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MoreHorizontal, Search, FileDown, Plus, Trash2, Edit, User } from "lucide-react"
import { toast } from "sonner"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

// Mock Data Initial State
const initialUsers = [
    {
        id: "1",
        name: "John Doe",
        email: "john@example.com",
        plan: "Pro",
        status: "Active",
        credits: 450,
        joined: "Jan 12, 2024",
        avatar: "JD"
    },
    {
        id: "2",
        name: "Alice Smith",
        email: "alice@example.com",
        plan: "Enterprise",
        status: "Active",
        credits: 12000,
        joined: "Feb 05, 2024",
        avatar: "AS"
    },
    {
        id: "3",
        name: "Bob Johnson",
        email: "bob@example.com",
        plan: "Free",
        status: "Suspended",
        credits: 0,
        joined: "Mar 19, 2024",
        avatar: "BJ"
    },
    {
        id: "4",
        name: "Sarah Wilson",
        email: "sarah@example.com",
        plan: "Pro",
        status: "Active",
        credits: 850,
        joined: "Apr 02, 2024",
        avatar: "SW"
    },
    {
        id: "5",
        name: "Mike Brown",
        email: "mike@example.com",
        plan: "Free",
        status: "Active",
        credits: 50,
        joined: "Apr 10, 2024",
        avatar: "MB"
    },
]

export default function UsersManagement() {
    const [users, setUsers] = useState(initialUsers)
    const [isAddUserOpen, setIsAddUserOpen] = useState(false)
    const [newUser, setNewUser] = useState({ name: "", email: "", plan: "Free" })

    // Load users from Mock DB
    useEffect(() => {
        const storedUsers = AuthStorage.getUsersDB()
        if (storedUsers && storedUsers.length > 0) {
            // Map stored users to display format
            const mappedStoredUsers = storedUsers.map(u => ({
                id: u.id || Math.random().toString(36).substr(2, 9),
                name: u.name,
                email: u.email,
                plan: "Free", // Default for new signups
                status: u.isVerified ? "Active" : "Pending",
                credits: 100,
                joined: u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : "Just now",
                avatar: u.name ? u.name.substring(0, 2).toUpperCase() : "U"
            }))

            // Merge with initial, avoiding duplicates by email
            const combined = [...initialUsers]
            mappedStoredUsers.forEach(newU => {
                if (!combined.find(c => c.email === newU.email)) {
                    combined.unshift(newU) // Add new users to top
                }
            })
            setUsers(combined)
        }
    }, [])

    // Handler: Add User
    const handleAddUser = (e) => {
        e.preventDefault()
        if (!newUser.name || !newUser.email) {
            toast.error("Please fill in all fields")
            return
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(newUser.email)) {
            toast.error("Please enter a valid email address")
            return
        }

        const user = {
            id: Math.random().toString(36).substr(2, 9),
            name: newUser.name,
            email: newUser.email,
            plan: newUser.plan,
            status: "Active",
            credits: 100, // Default signup credits
            joined: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
            avatar: newUser.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
        }

        setUsers([user, ...users])
        setIsAddUserOpen(false)
        setNewUser({ name: "", email: "", plan: "Free" })
        toast.success("User added successfully")
    }

    // Handler: Delete User
    const handleDeleteUser = (id) => {
        setUsers(users.filter(user => user.id !== id))
        toast.error("User deleted")
    }

    // Handler: Export CSV
    const handleExport = () => {
        const headers = ["ID,Name,Email,Plan,Status,Joined"]
        const csv = users.map(user =>
            `${user.id},${user.name},${user.email},${user.plan},${user.status},${user.joined}`
        )
        const csvContent = "data:text/csv;charset=utf-8," + [headers, ...csv].join("\n")
        const encodedUri = encodeURI(csvContent)
        const link = document.createElement("a")
        link.setAttribute("href", encodedUri)
        link.setAttribute("download", "saas_users_export.csv")
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        toast.info("Exporting user list csv...")
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                        Users Management
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400">
                        Manage your SaaS users, track usage, and handle subscriptions.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" onClick={handleExport}>
                        <FileDown className="mr-2 h-4 w-4" /> Export
                    </Button>

                    <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <Plus className="mr-2 h-4 w-4" /> Add User
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Add New User</DialogTitle>
                                <DialogDescription>
                                    Create a new user account manually here. Click save when you're done.
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={handleAddUser} className="grid gap-4 py-4">
                                <div className="grid gap-2">
                                    <label htmlFor="name" className="text-sm font-medium">Name</label>
                                    <Input
                                        id="name"
                                        value={newUser.name}
                                        onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                                        placeholder="Pedro Duarte"
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <label htmlFor="email" className="text-sm font-medium">Email</label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={newUser.email}
                                        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                                        placeholder="pedro@example.com"
                                    />
                                </div>
                            </form>
                            <DialogFooter>
                                <Button type="submit" onClick={handleAddUser}>Save changes</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            <div className="flex items-center gap-4 bg-white p-4 rounded-lg border border-slate-200 shadow-sm dark:bg-dark-card dark:border-dark-border">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search users..."
                        className="w-full bg-transparent pl-9 placeholder:text-slate-500 focus:outline-none text-sm h-9"
                    />
                </div>
                {/* Filter dropdowns could go here */}
            </div>

            <div className="rounded-md border border-slate-200 bg-white shadow-sm dark:border-dark-border dark:bg-dark-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>User Name</TableHead>
                            <TableHead>Plan</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Credits Left</TableHead>
                            <TableHead>Joined Date</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell className="font-medium">
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                            {user.avatar}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium leading-none">{user.name}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.plan === 'Enterprise' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300' :
                                        user.plan === 'Pro' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300' :
                                            'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300'
                                        }`}>
                                        {user.plan}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.status === 'Active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300' :
                                        'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
                                        }`}>
                                        {user.status}
                                    </span>
                                </TableCell>
                                <TableCell>{user.credits.toLocaleString()}</TableCell>
                                <TableCell>{user.joined}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(user.id)}>
                                                Copy ID
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem asChild>
                                                <Link to={`/users/${user.id}`} className="flex items-center cursor-pointer">
                                                    <User className="mr-2 h-4 w-4" /> View Profile
                                                </Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem>
                                                <Edit className="mr-2 h-4 w-4" /> Edit Details
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem className="text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-900/20" onClick={() => handleDeleteUser(user.id)}>
                                                <Trash2 className="mr-2 h-4 w-4" /> Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* Pagination UI */}
            <div className="flex items-center justify-between">
                <div className="text-sm text-slate-500 dark:text-slate-400">
                    Showing <strong>1-{users.length}</strong> of <strong>{users.length}</strong> users
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" disabled>Previous</Button>
                    <Button variant="outline" size="sm" className="bg-primary-50 text-primary-600 border-primary-200 dark:bg-primary-900/20 dark:border-primary-800">1</Button>
                    {users.length > 5 && <Button variant="outline" size="sm">2</Button>}
                    <Button variant="outline" size="sm" disabled={users.length <= 5}>Next</Button>
                </div>
            </div>
        </div>
    )
}
