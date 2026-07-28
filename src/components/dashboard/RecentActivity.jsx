// Avatar component import removed since we use div fallback for now
export function RecentActivity() {
    const activities = [
        {
            user: "John Doe",
            email: "john@example.com",
            action: "Subscribed to Pro Plan",
            time: "2 min ago",
            initials: "JD",
        },
        {
            user: "Alice Smith",
            email: "alice@example.com",
            action: "API Limit Reached",
            time: "15 min ago",
            initials: "AS",
        },
        {
            user: "Bob Johnson",
            email: "bob@example.com",
            action: "New User Registered",
            time: "1 hour ago",
            initials: "BJ",
        },
        {
            user: "Sarah Wilson",
            email: "sarah@example.com",
            action: "Invoice Paid",
            time: "3 hours ago",
            initials: "SW",
        },
    ]

    return (
        <div className="space-y-8">
            {activities.map((item, index) => (
                <div key={index} className="flex items-center">
                    <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {item.initials}
                    </div>
                    <div className="ml-4 space-y-1">
                        <p className="text-sm font-medium leading-none">{item.user}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            {item.action}
                        </p>
                    </div>
                    <div className="ml-auto font-medium text-xs text-slate-500">
                        {item.time}
                    </div>
                </div>
            ))}
        </div>
    )
}
