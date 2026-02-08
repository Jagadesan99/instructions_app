import { MobileNav } from "@/components/mobile-nav";

export default function MainLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="flex flex-col min-h-screen bg-background">
            {/* 
        Constrain width to mobile size (max-w-md) on desktop to simulate app feel.
        mx-auto centers it.
      */}
            <main className="flex-1 pb-20 container max-w-md mx-auto p-4 animate-in fade-in duration-500">
                {children}
            </main>
            <MobileNav />
        </div>
    );
}
