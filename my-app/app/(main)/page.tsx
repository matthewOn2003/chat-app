import { MessageSquare } from 'lucide-react';

export default function WelcomePage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8">
      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
        <MessageSquare className="w-10 h-10" />
      </div>
      <h2 className="text-lg font-semibold text-slate-600">Select a conversation</h2>
      <p className="text-sm max-w-xs text-center mt-2">
        Choose a contact from the left to start chatting or viewing history.
      </p>
    </div>
  );
}