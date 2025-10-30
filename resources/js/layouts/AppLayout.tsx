import React from "react"
import { Sidebar, SidebarProvider } from "@/components/ui/sidebar"
import { Head } from "@inertiajs/react"

export default function AppLayout({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <SidebarProvider>
            <Head title={title} />
            <div className="flex">
                <Sidebar />
                <main className="flex-1 p-6 bg-gray-100 min-h-screen">{children}</main>
            </div>
        </SidebarProvider>
    )
}
