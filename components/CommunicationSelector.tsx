"use client";

export type ChannelType = "slack" | "email" | "teams";

interface CommunicationSelectorProps {
  selectedChannel: ChannelType;
  onSelect: (channel: ChannelType) => void;
}

export default function CommunicationSelector({ selectedChannel, onSelect }: CommunicationSelectorProps) {
  return (
    <section className="glass-card p-6 rounded-xl space-y-4">
      <div className="flex items-center gap-2">
        <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
        <h2 className="font-headline-sm text-xs font-bold uppercase tracking-wider text-on-surface">MESSAGE TYPE</h2>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {/* Slack */}
        <button
          onClick={() => onSelect("slack")}
          className={`flex flex-col items-center justify-center p-3 rounded-xl bg-[#350d36] transition-all gap-1.5 group relative overflow-hidden cursor-pointer ${
            selectedChannel === "slack"
              ? "ring-2 ring-primary border-primary shadow-lg shadow-[#350d36]/50 opacity-100"
              : "border border-white/5 opacity-60 hover:opacity-90"
          }`}
        >
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <svg className="w-6 h-6 z-10" viewBox="0 0 54 54" xmlns="http://www.w3.org/2000/svg">
            <g fill="none" fillRule="evenodd">
              <path d="M19.712 18.288a5.417 5.417 0 1 1 0-10.835 5.417 5.417 0 0 1 0 10.835m0 5.417H8.118a5.417 5.417 0 1 1 0-10.834h11.594v10.834z" fill="#36C5F0"></path>
              <path d="M35.712 18.288a5.417 5.417 0 1 1 10.835 0 5.417 5.417 0 0 1-10.835 0m-5.417 0V6.694a5.417 5.417 0 1 1 10.835 0v11.594H30.295z" fill="#2EB67D"></path>
              <path d="M35.712 35.712a5.417 5.417 0 1 1 0 10.835 5.417 5.417 0 0 1 0-10.835m0-5.417h11.594a5.417 5.417 0 1 1 0 10.835H35.712V30.295z" fill="#ECB22E"></path>
              <path d="M19.712 35.712a5.417 5.417 0 1 1-10.835 0 5.417 5.417 0 0 1 10.835 0m5.417 0v11.594a5.417 5.417 0 1 1-10.834 0V35.712h10.834z" fill="#E01E5A"></path>
            </g>
          </svg>
          <span className="text-xs font-label-bold text-white z-10">Slack</span>
        </button>

        {/* Gmail */}
        <button
          onClick={() => onSelect("email")}
          className={`flex flex-col items-center justify-center p-3 rounded-xl bg-white transition-all gap-1.5 group relative overflow-hidden cursor-pointer ${
            selectedChannel === "email"
              ? "ring-2 ring-primary border-primary shadow-lg shadow-white/10 opacity-100"
              : "border border-gray-200 opacity-60 hover:opacity-90"
          }`}
        >
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <svg className="w-6 h-6 z-10" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 4.5v15c0 .85-.65 1.5-1.5 1.5H21V7.38l-9 6.75-9-6.75V21H1.5C.65 21 0 20.35 0 19.5v-15c0-.4.15-.75.45-1.05.3-.3.65-.45 1.05-.45H3l9 6.75L21 3h1.5c.4 0 .75.15 1.05.45.3.3.45.65.45 1.05z" fill="#EA4335"></path>
          </svg>
          <span className="text-xs font-label-bold text-gray-800 z-10">Gmail</span>
        </button>

        {/* Teams */}
        <button
          onClick={() => onSelect("teams")}
          className={`flex flex-col items-center justify-center p-3 rounded-xl bg-[#4b53bc] transition-all gap-1.5 group relative overflow-hidden cursor-pointer ${
            selectedChannel === "teams"
              ? "ring-2 ring-primary border-primary shadow-lg shadow-[#4b53bc]/50 opacity-100"
              : "border border-white/5 opacity-60 hover:opacity-90"
          }`}
        >
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <svg className="w-6 h-6 z-10" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path clipRule="evenodd" d="M13.5 6C13.5 4.34315 14.8431 3 16.5 3C18.1569 3 19.5 4.34315 19.5 6C19.5 7.65685 18.1569 9 16.5 9C14.8431 9 13.5 7.65685 13.5 6ZM11.25 10.5C11.25 9.25736 12.2574 8.25 13.5 8.25H19.5C20.7426 8.25 21.75 9.25736 21.75 10.5V18C21.75 19.2426 20.7426 20.25 19.5 20.25H13.5C12.2574 20.25 11.25 19.2426 11.25 18V10.5ZM5.25 8.25C3.59315 8.25 2.25 9.59315 2.25 11.25C2.25 12.9069 3.59315 14.25 5.25 14.25C6.90685 14.25 8.25 12.9069 8.25 11.25C8.25 9.59315 6.90685 8.25 5.25 8.25ZM2.25 15.75C1.00736 15.75 0 16.7574 0 18V21C0 22.2426 1.00736 23.25 2.25 23.25H8.25C9.49264 23.25 10.5 22.2426 10.5 21V18C10.5 16.7574 9.49264 15.75 8.25 15.75H2.25Z" fill="white" fillRule="evenodd"></path>
          </svg>
          <span className="text-xs font-label-bold text-white z-10">Teams</span>
        </button>
      </div>
    </section>
  );
}
