"use client";

import SearchBar from '../../components/sidebar/SearchBar';
import ContactItem from '../../components/sidebar/ContactItem';
import { useContactStore } from '../../store/useContactStore';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { contacts, searchQuery } = useContactStore();

  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white">
      {/* Sidebar */}
      <aside className="w-80 border-r border-slate-200 flex flex-col flex-shrink-0 bg-white">
        <div className="p-4 flex items-center justify-between">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Messages
          </h1>
        </div>
        <SearchBar />
        <div className="flex-1 overflow-y-auto pt-2 no-scrollbar">
          {filteredContacts.map(contact => (
            <ContactItem key={contact.id} contact={contact} />
          ))}
        </div>
      </aside>

      {/* Chat Area */}
      <main className="flex-1 relative flex flex-col bg-slate-50">
        {children}
      </main>
    </div>
  );
}