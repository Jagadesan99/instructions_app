export default function ShareLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <main className="w-full max-w-md w-full animate-in zoom-in-95 duration-500">
                {children}
            </main>
        </div>
    );
}
