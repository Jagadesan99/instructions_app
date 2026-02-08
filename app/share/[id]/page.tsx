"use client";

import { useParams } from "next/navigation";
import { Info, User } from "lucide-react";

export default function SharePage() {
    const params = useParams();
    const id = params.id as string;
    const name = id === "1" ? "Mom" : "Friend";

    return (
        <div className="space-y-6">
            <div className="flex flex-col items-center space-y-2 text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-violet-700 rounded-full flex items-center justify-center shadow-2xl shadow-primary/20">
                    <span className="text-3xl font-bold text-white">Me</span>
                </div>
                <h1 className="text-2xl font-bold text-foreground">Instructions for {name}</h1>
                <p className="text-sm text-muted-foreground">Updated just now</p>
            </div>

            <div className="space-y-4">
                {/* Important/Specific Card */}
                <div className="bg-card border border-primary/20 rounded-2xl p-6 shadow-lg relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                    <div className="flex items-center space-x-2 text-primary mb-3">
                        <Info className="w-5 h-5" />
                        <h2 className="font-semibold">Important for You</h2>
                    </div>
                    <p className="text-foreground/90 leading-relaxed">
                        Please call me only after 6 PM on weekdays. On weekends, I'm free anytime before noon.
                    </p>
                </div>

                {/* Global Context Card */}
                <div className="bg-muted/10 border border-border/50 rounded-2xl p-6">
                    <div className="flex items-center space-x-2 text-muted-foreground mb-3">
                        <User className="w-5 h-5" />
                        <h2 className="font-semibold text-sm uppercase tracking-wide">General Context</h2>
                    </div>
                    <p className="text-muted-foreground/80 text-sm leading-relaxed">
                        I prefer text messages over calls for non-urgent matters. I try to reply within an hour.
                    </p>
                </div>
            </div>

            <div className="text-center pt-8">
                <p className="text-xs text-muted-foreground">Powered by Contact Instructions</p>
            </div>
        </div>
    );
}
