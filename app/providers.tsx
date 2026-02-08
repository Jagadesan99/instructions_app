"use client";

import { ContactsProvider } from "./context/contacts-context";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ContactsProvider>
            {children}
        </ContactsProvider>
    );
}
