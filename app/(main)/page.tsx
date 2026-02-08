"use client";

import { Plus, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useContacts } from "@/app/context/contacts-context";
import AddContactDialog from "@/app/components/AddContactDialog";

export default function Home() {
    const { contacts, addContact } = useContacts();
    const [isAddContactOpen, setIsAddContactOpen] = useState(false);

    const handleSaveContact = (name: string, relation: string) => {
        addContact(name, relation);
    };

    return (
        <div className="space-y-6">
            <header className="flex items-center justify-between pt-4">
                <div>
                    <h1 className="text-2xl font-bold bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent">
                        Contacts
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Manage your instructions
                    </p>
                </div>
                <button className="p-2 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors">
                    <Search className="w-5 h-5" />
                </button>
            </header>

            <div className="grid gap-3">
                {contacts.length === 0 ? (
                    <div className="text-center py-10 text-muted-foreground">
                        <p>No contacts yet. Add one!</p>
                    </div>
                ) : (
                    contacts.map((contact) => (
                        <Link
                            key={contact.id}
                            href={`/contact/${contact.id}`}
                            className="group flex items-center p-4 rounded-2xl bg-card border border-border/50 hover:bg-muted/50 transition-all active:scale-[0.98]"
                        >
                            <div
                                className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-semibold text-white shadow-lg ${contact.color}`}
                            >
                                {contact.name[0]}
                            </div>
                            <div className="ml-4 flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                                        {contact.name}
                                    </h3>
                                    {contact.status === 'pending' && (
                                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                                            Pending
                                        </span>
                                    )}
                                </div>
                                <p className="text-xs text-muted-foreground">{contact.relation}</p>
                            </div>
                        </Link>
                    ))
                )}
            </div>

            <button
                onClick={() => setIsAddContactOpen(true)}
                className="fixed bottom-24 right-4 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-xl flex items-center justify-center hover:bg-primary/90 transition-transform hover:scale-105 active:scale-95 z-40"
            >
                <Plus className="w-6 h-6" />
            </button>

            <AddContactDialog
                isOpen={isAddContactOpen}
                onClose={() => setIsAddContactOpen(false)}
                onSave={handleSaveContact}
            />
        </div>
    );
}
