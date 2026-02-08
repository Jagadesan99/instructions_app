"use client";

import { ArrowLeft, Eye, Save, Send, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useContacts } from "@/app/context/contacts-context";
import { useState, useEffect } from "react";

export default function ContactPage() {
    const params = useParams();
    const router = useRouter();
    const { getContact, updateContactInstructions, inviteContact, simulateAcceptInvite } = useContacts();
    const id = params.id as string;

    const contact = getContact(id);
    const [instructions, setInstructions] = useState("");

    useEffect(() => {
        if (contact) {
            setInstructions(contact.specificInstructions || "");
        }
    }, [contact]);

    if (!contact) {
        return (
            <div className="flex flex-col items-center justify-center h-screen space-y-4">
                <p>Contact not found</p>
                <Link href="/" className="text-primary hover:underline">Go Home</Link>
            </div>
        );
    }

    const handleSave = () => {
        updateContactInstructions(id, instructions);
        // Optionally show toast or feedback
    };

    const handleInvite = () => {
        inviteContact(id);
    };

    return (
        <div className="space-y-6">
            <header className="flex items-center space-x-4 pt-4">
                <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-muted transition-colors">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <div>
                    <h1 className="text-xl font-bold text-foreground">{contact.name}</h1>
                    <p className="text-xs text-muted-foreground">{contact.relation}</p>
                </div>
            </header>

            {/* Status Banner */}
            {contact.status === 'pending' ? (
                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 flex flex-col items-start space-y-3">
                    <div className="flex items-center space-x-2 text-yellow-600 dark:text-yellow-400">
                        <span className="font-semibold text-sm">Invite Pending</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        {contact.name} needs to accept your invite to see these instructions.
                    </p>
                    <button
                        onClick={handleInvite}
                        className="flex items-center space-x-2 px-3 py-1.5 bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 rounded-lg text-xs font-medium hover:bg-yellow-500/30 transition-colors"
                    >
                        <Send className="w-3 h-3" />
                        <span>Resend Invite</span>
                    </button>
                    {/* Demo Only: Simulate Acceptance */}
                    <div className="pt-2 text-[10px] text-muted-foreground w-full border-t border-yellow-500/20 mt-2">
                        Demo: <button onClick={() => simulateAcceptInvite(id)} className="underline hover:text-foreground">Click here to simulate them accepting (not impl)</button>
                    </div>
                </div>
            ) : (
                <div className="flex items-center space-x-2 text-green-600 dark:text-green-400 bg-green-500/10 border border-green-500/20 rounded-xl p-3">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">Invitation Accepted</span>
                </div>
            )}

            {/* Global Instructions Preview */}
            <section className="bg-muted/30 border border-border/50 rounded-xl p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Global Instructions</h3>
                <p className="text-sm text-foreground/80 line-clamp-3 italic">
                    &quot;I prefer text messages over calls. I am usually available after 6 PM...&quot;
                </p>
            </section>

            {/* Specific Instructions */}
            <section className="space-y-3">
                <h3 className="text-sm font-semibold text-foreground flex items-center justify-between">
                    <span>Specific Instructions for {contact.name}</span>
                    <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full">Overrides Global</span>
                </h3>
                <textarea
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    className="w-full h-40 bg-card border border-border rounded-xl p-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none transition-all placeholder:text-muted-foreground/50"
                    placeholder={`Add specific instructions for ${contact.name}...`}
                />
                <div className="flex justify-end space-x-3">
                    <Link href={`/share/${id}`} className="flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                        <Eye className="w-4 h-4" />
                        <span>Preview</span>
                    </Link>
                    <button
                        onClick={handleSave}
                        className="flex items-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors active:scale-95 shadow-lg shadow-primary/25"
                    >
                        <Save className="w-4 h-4" />
                        <span>Save</span>
                    </button>
                </div>
            </section>
        </div>
    );
}
