"use client";

import { Save, User } from "lucide-react";

export default function ProfilePage() {
    return (
        <div className="space-y-6">
            <header className="pt-4">
                <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
                <p className="text-sm text-muted-foreground">
                    Control how everyone sees your instructions.
                </p>
            </header>

            <section className="bg-card border border-border/50 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center space-x-3 text-primary">
                    <User className="w-5 h-5" />
                    <h2 className="font-semibold text-foreground">Global Instructions</h2>
                </div>
                <p className="text-xs text-muted-foreground">
                    These instructions apply to everyone unless you override them specifically for a contact.
                </p>

                <textarea
                    className="w-full h-40 bg-muted/50 rounded-xl p-4 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none transition-all"
                    placeholder="e.g., I prefer text messages over calls. I am usually available after 6 PM..."
                />

                <div className="flex justify-end">
                    <button className="flex items-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors active:scale-95">
                        <Save className="w-4 h-4" />
                        <span>Save Global Changes</span>
                    </button>
                </div>
            </section>
        </div>
    );
}
