import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useTheme } from "@/components/theme-provider"
import { useEffect, useState } from 'react'

const data = [
    { name: 'Jan', total: 1200 },
    { name: 'Feb', total: 2100 },
    { name: 'Mar', total: 1800 },
    { name: 'Apr', total: 2400 },
    { name: 'May', total: 3200 },
    { name: 'Jun', total: 3800 },
    { name: 'Jul', total: 4200 },
];

export function OverviewChart({ className }) {
    const { theme } = useTheme()
    const [isDark, setIsDark] = useState(false)

    useEffect(() => {
        if (theme === 'dark') {
            setIsDark(true)
        } else if (theme === 'system') {
            setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches)
        } else {
            setIsDark(false)
        }
    }, [theme])

    return (
        <div className={className}>
            <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis
                        dataKey="name"
                        stroke="#94a3b8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        stroke="#94a3b8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `${value}`}
                    />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#334155" : "#e2e8f0"} />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: isDark ? '#1e293b' : 'white',
                            borderRadius: '8px',
                            border: isDark ? '1px solid #334155' : '1px solid #e2e8f0'
                        }}
                        itemStyle={{ color: isDark ? '#e2e8f0' : '#0f172a' }}
                        labelStyle={{ color: isDark ? '#94a3b8' : '#64748b' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="total"
                        stroke="#6366f1"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorTotal)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}
