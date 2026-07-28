import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Zap, Shield, Crown } from "lucide-react"

const plans = [
    {
        name: "Free",
        price: "$0",
        description: "For hobbyists and side projects.",
        features: ["1,000 API calls/mo", "5 Projects", "Community Support"],
        icon: Zap,
        color: "text-slate-500",
        btnText: "Current Plan",
        btnVariant: "outline"
    },
    {
        name: "Pro",
        price: "$29",
        description: "For startups and growing businesses.",
        features: ["50,000 API calls/mo", "Unlimited Projects", "Priority Support", "Advanced Analytics"],
        icon: Crown,
        color: "text-blue-500",
        popular: true,
        btnText: "Upgrade to Pro",
        btnVariant: "default"
    },
    {
        name: "Enterprise",
        price: "$99",
        description: "For large scale applications.",
        features: ["Unlimited API calls", "SLA", "Dedicated Manager", "SSO & Audit Logs"],
        icon: Shield,
        color: "text-purple-500",
        btnText: "Contact Sales",
        btnVariant: "secondary"
    }
]

export default function Billing() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    Subscription & Billing
                </h1>
                <p className="text-slate-500 dark:text-slate-400">
                    Manage your plan and payment details.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {plans.map((plan, index) => (
                    <Card key={index} className={`relative flex flex-col ${plan.popular ? 'border-primary-500 shadow-md ring-1 ring-primary-500' : ''}`}>
                        {plan.popular && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-600 px-3 py-1 text-xs font-medium text-white">
                                Most Popular
                            </div>
                        )}
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <plan.icon className={`h-5 w-5 ${plan.color}`} />
                                <CardTitle>{plan.name}</CardTitle>
                            </div>
                            <div className="mt-2">
                                <span className="text-3xl font-bold">{plan.price}</span>
                                <span className="text-slate-500">/month</span>
                            </div>
                            <CardDescription>{plan.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <ul className="space-y-2 text-sm">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2">
                                        <Check className="h-4 w-4 text-green-500" />
                                        <span className="text-slate-600 dark:text-slate-300">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" variant={plan.btnVariant}>{plan.btnText}</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Payment Method</CardTitle>
                    <CardDescription>Manage your payment details.</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="h-10 w-16 bg-slate-100 rounded flex items-center justify-center font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            VISA
                        </div>
                        <div>
                            <p className="font-medium text-slate-900 dark:text-slate-100">Visa ending in 4242</p>
                            <p className="text-xs text-slate-500">Expiry 12/28</p>
                        </div>
                    </div>
                    <Button variant="outline">Edit</Button>
                </CardContent>
            </Card>
        </div>
    )
}
