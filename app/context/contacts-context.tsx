"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface Contact {
    id: string;
    name: string;
    relation: string; // 'Family', 'Friend', 'Work', etc.
    status: 'pending' | 'accepted';
    color: string;
    specificInstructions?: string;
}

interface ContactsContextType {
    contacts: Contact[];
    addContact: (name: string, relation: string) => void;
    getContact: (id: string) => Contact | undefined;
    updateContactInstructions: (id: string, instructions: string) => void;
    inviteContact: (id: string) => void;
    simulateAcceptInvite: (id: string) => void;
}

const ContactsContext = createContext<ContactsContextType | undefined>(undefined);

// Helper to generate random colors
const getRandomColor = () => {
    const colors = ["bg-pink-500", "bg-blue-500", "bg-orange-500", "bg-green-500", "bg-purple-500", "bg-teal-500"];
    return colors[Math.floor(Math.random() * colors.length)];
};

export function ContactsProvider({ children }: { children: React.ReactNode }) {
    // Initialize with some mock data, but fully client-side state for now.
    const [contacts, setContacts] = useState<Contact[]>([
        { id: "1", name: "Mom", relation: "Family", status: "accepted", color: "bg-pink-500" },
        { id: "2", name: "Alice", relation: "Friend", status: "accepted", color: "bg-blue-500" },
    ]);

    // Persist to localStorage (optional, but good for "mocking" persistence across refreshes)
    useEffect(() => {
        const stored = localStorage.getItem("contacts");
        if (stored) {
            setContacts(JSON.parse(stored));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("contacts", JSON.stringify(contacts));
    }, [contacts]);

    const addContact = (name: string, relation: string) => {
        const newContact: Contact = {
            id: Date.now().toString(),
            name,
            relation,
            status: 'pending',
            color: getRandomColor(),
        };
        setContacts(prev => [...prev, newContact]);
    };

    const getContact = (id: string) => {
        return contacts.find(c => c.id === id);
    };

    const updateContactInstructions = (id: string, instructions: string) => {
        setContacts(prev => prev.map(c =>
            c.id === id ? { ...c, specificInstructions: instructions } : c
        ));
    };

    const inviteContact = (id: string) => {
        // Mock invite flow: pending -> accepted after 2 seconds
        // In a real app, this would send an email/sms.
        // For now, we just flip the status or we could leave it pending to show the UI state.
        // Let's just flip it for immediate gratification in a demo, 
        // or keep it pending and have a "Force Accept" button?
        // User asked: "i can send invite and they should accept". 
        // So let's keep it pending, and maybe auto-accept after timeout for demo?

        // Let's just keep it pending and provide a "Simulate Acceptance" button in the UI for clarity.
        // But initially, this function just ensures the invite is "sent".
        // Actually, let's make it so calling this function sets it to pending (if not already), 
        // but newly created contacts are already pending.
        // Maybe this function is "Resend Invite".

        console.log(`Invite sent to contact ${id}`);
    };

    const simulateAcceptInvite = (id: string) => {
        setContacts(prev => prev.map(c =>
            c.id === id ? { ...c, status: 'accepted' } : c
        ));
    };

    return (
        <ContactsContext.Provider value={{ contacts, addContact, getContact, updateContactInstructions, inviteContact, simulateAcceptInvite }}>
            {children}
        </ContactsContext.Provider>
    );
}

export function useContacts() {
    const context = useContext(ContactsContext);
    if (context === undefined) {
        throw new Error("useContacts must be used within a ContactsProvider");
    }
    return context;
}
