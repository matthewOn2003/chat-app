import { Search } from 'lucide-react';
import { useContactStore } from '../../store/useContactStore';

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useContactStore();

  return (
    <div className="px-4 py-2 relative">
      <Search className="absolute left-7 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
      <input
        type="text"
        placeholder="Search chats..."
        className="w-full bg-slate-100 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}