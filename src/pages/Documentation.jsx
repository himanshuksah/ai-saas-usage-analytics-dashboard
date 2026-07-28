import { Button } from "@/components/ui/button"

export default function Documentation() {
    return (
        <div className="max-w-4xl mx-auto py-10 px-6">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">Documentation</h1>
                <p className="text-xl text-slate-500 dark:text-slate-400">Everything you need to build with our API.</p>
            </div>

            <div className="flex gap-6">
                <div className="w-64 shrink-0 hidden lg:block">
                    <nav className="flex flex-col gap-1 sticky top-6">
                        <a href="#introduction" className="block px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-md dark:bg-primary-900/20 dark:text-primary-400">Introduction</a>
                        <a href="#authentication" className="block px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200">Authentication</a>
                        <a href="#endpoints" className="block px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200">Endpoints</a>
                        <a href="#errors" className="block px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200">Errors</a>
                    </nav>
                </div>

                <div className="flex-1 space-y-12">
                    <section id="introduction" className="scroll-mt-20">
                        <h2 className="text-2xl font-bold mb-4">Introduction</h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            Welcome to the SaaS API documentation. Our API allows you to integrate powerful AI capabilities directly into your applications.
                            This documentation provides detailed information on how to use our endpoints, manage authentication, and handle responses.
                        </p>
                    </section>

                    <section id="authentication" className="scroll-mt-20">
                        <h2 className="text-2xl font-bold mb-4">Authentication</h2>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                            All API requests must be authenticated using a Bearer Token. You can generate an API key from your dashboard.
                        </p>
                        <div className="bg-slate-900 p-4 rounded-md overflow-x-auto text-slate-200 font-mono text-sm">
                            Authorization: Bearer tk_live_123456789
                        </div>
                    </section>

                    <section id="endpoints" className="scroll-mt-20">
                        <h2 className="text-2xl font-bold mb-4">Endpoints</h2>
                        <div className="space-y-6">
                            <div className="border border-slate-200 rounded-lg p-6 dark:border-slate-800">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="bg-green-100 text-green-700 font-bold px-2 py-1 rounded text-xs dark:bg-green-900/30 dark:text-green-400">POST</span>
                                    <code className="text-sm font-mono">/v1/generate</code>
                                </div>
                                <p className="text-slate-600 dark:text-slate-400 mb-4">Generate text using our AI models.</p>
                                <h4 className="font-semibold text-sm mb-2">Parameters</h4>
                                <ul className="list-disc list-inside text-sm text-slate-600 dark:text-slate-400">
                                    <li>model (string): The model ID to use</li>
                                    <li>prompt (string): The input text</li>
                                </ul>
                            </div>

                            <div className="border border-slate-200 rounded-lg p-6 dark:border-slate-800">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="bg-blue-100 text-blue-700 font-bold px-2 py-1 rounded text-xs dark:bg-blue-900/30 dark:text-blue-400">GET</span>
                                    <code className="text-sm font-mono">/v1/usage</code>
                                </div>
                                <p className="text-slate-600 dark:text-slate-400">Retrieve your current usage statistics.</p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}
