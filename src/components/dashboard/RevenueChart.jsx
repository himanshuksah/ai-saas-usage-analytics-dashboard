import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { useTheme } from "@/components/theme-provider"
import { useEffect, useState } from 'react'

const data = [
    { name: 'Mon', revenue: 400 },
    { name: 'Tue', revenue: 300 },
    { name: 'Wed', revenue: 550 },
    { name: 'Thu', revenue: 450 },
    { name: 'Fri', revenue: 600 },
    { name: 'Sat', revenue: 700 },
    { name: 'Sun', revenue: 350 },
];

export function RevenueChart({ className }) {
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
                <BarChart data={data}>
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
                        tickFormatter={(value) => `$${value}`}
                    />
                    <Tooltip
                        cursor={{ fill: 'transparent' }}
                        contentStyle={{
                            backgroundColor: isDark ? '#1e293b' : 'white',
                            borderRadius: '8px',
                            border: isDark ? '1px solid #334155' : '1px solid #e2e8f0'
                        }}
                        itemStyle={{ color: isDark ? '#e2e8f0' : '#0f172a' }}
                    />
                    <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={30} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
