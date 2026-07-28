import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { useTheme } from "@/components/theme-provider"
import { useEffect, useState } from 'react'

const data = [
    { name: 'Pro Plan', value: 400 },
    { name: 'Enterprise', value: 300 },
    { name: 'Starter', value: 300 },
    { name: 'Free', value: 200 },
];

const COLORS = ['#4f46e5', '#818cf8', '#c7d2fe', '#e2e8f0'];

export function SubscriptionPieChart({ className }) {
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
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        fill="#8884d8"
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{
                            backgroundColor: isDark ? '#1e293b' : 'rgba(255, 255, 255, 0.95)',
                            borderRadius: '8px',
                            border: isDark ? '1px solid #334155' : 'none',
                            boxShadow: isDark ? 'none' : '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                        }}
                        itemStyle={{ color: isDark ? '#e2e8f0' : '#0f172a' }}
                    />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}
