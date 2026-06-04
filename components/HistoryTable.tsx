"use client";

import { useState } from "react";

interface HistoryItem {
  id: string;
  situation: string;
  tone: string;
  channel: string;
  context: string | null;
  generated_response: any;
  created_at: string;
}

interface HistoryTableProps {
  items: HistoryItem[];
  onClearItem?: (id: string) => void;
  onClearAll?: () => void;
}

export default function HistoryTable({ items, onClearItem, onClearAll }: HistoryTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedItems = items.slice(startIndex, startIndex + itemsPerPage);

  const getSituationLabel = (id: string) => {
    const maps: Record<string, string> = {
      "salary-not-credited": "Salary Delay",
      "deadline-extension": "Deadline Extension",
      "leave-request": "Leave Request",
      "follow-up": "Follow-up",
      "escalation": "Escalation",
      "manager-conflict": "Manager Conflict",
      "clarification": "Clarification",
      "recruiter-follow-up": "Recruiter Follow-up",
    };
    return maps[id] || id;
  };

  const getResponsePreview = (response: any, channel: string) => {
    if (!response) return "";
    if (typeof response === "string") return response;
    if (response.responseText) return response.responseText;
    if (channel === "email" && response.body) {
      return response.body;
    }
    return JSON.stringify(response);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden border-outline-variant/10">
      <div className="flex justify-between items-center p-6 border-b border-outline-variant/10 bg-surface-container/30">
        <div>
          <h2 className="text-lg font-bold text-on-surface">Generation Logs</h2>
          <p className="text-xs text-on-surface-variant">Review and copy your past communication generations.</p>
        </div>
        {items.length > 0 && onClearAll && (
          <button
            onClick={onClearAll}
            className="px-3 py-1.5 rounded-lg border border-error/30 text-error hover:bg-error/10 text-xs font-semibold transition-all cursor-pointer"
          >
            Clear History
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="p-12 text-center space-y-4">
          <span className="material-symbols-outlined text-4xl text-on-surface-variant/40">
            history
          </span>
          <p className="text-on-surface-variant font-body-md text-sm max-w-sm mx-auto">
            Your generation history is currently empty. Generated replies will appear here.
          </p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[700px] border-collapse">
              <thead className="bg-surface-container text-on-surface-variant border-b border-outline-variant/10">
                <tr>
                  <th className="p-4 text-xs font-label-bold uppercase tracking-wider">Date</th>
                  <th className="p-4 text-xs font-label-bold uppercase tracking-wider">Situation</th>
                  <th className="p-4 text-xs font-label-bold uppercase tracking-wider">Tone</th>
                  <th className="p-4 text-xs font-label-bold uppercase tracking-wider">Type</th>
                  <th className="p-4 text-xs font-label-bold uppercase tracking-wider">Preview</th>
                  <th className="p-4 text-xs font-label-bold uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {paginatedItems.map((item) => {
                  const preview = getResponsePreview(item.generated_response, item.channel);
                  const dateStr = new Date(item.created_at).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  });

                  return (
                    <tr key={item.id} className="hover:bg-surface-variant/10 transition-colors">
                      <td className="p-4 text-sm text-on-surface-variant whitespace-nowrap">{dateStr}</td>
                      <td className="p-4 text-sm font-semibold text-on-surface whitespace-nowrap">
                        {getSituationLabel(item.situation)}
                      </td>
                      <td className="p-4 text-sm whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          item.tone === "polite" ? "bg-primary/10 text-primary" :
                          item.tone === "balanced" ? "bg-accent-purple/10 text-accent-purple" :
                          "bg-error/10 text-error"
                        }`}>
                          {item.tone}
                        </span>
                      </td>
                      <td className="p-4 text-sm whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-surface-container text-on-surface-variant uppercase tracking-wider">
                          {item.channel}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-on-surface-variant max-w-[200px] truncate">
                        {preview}
                      </td>
                      <td className="p-4 text-sm text-right space-x-2 whitespace-nowrap">
                        <button
                          onClick={() => handleCopy(preview)}
                          className="px-2.5 py-1 rounded bg-primary/10 text-primary hover:bg-primary/20 text-xs font-bold transition-all cursor-pointer"
                        >
                          Copy
                        </button>
                        {onClearItem && (
                          <button
                            onClick={() => onClearItem(item.id)}
                            className="px-2.5 py-1 rounded bg-white/5 text-on-surface-variant hover:text-error hover:bg-error/10 text-xs font-bold transition-all cursor-pointer"
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center px-6 py-4 border-t border-outline-variant/10 bg-surface-container/10">
              <span className="text-xs text-on-surface-variant">
                Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, items.length)} of {items.length} generations
              </span>
              <div className="flex gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="px-3 py-1 rounded border border-outline-variant/20 hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent text-xs font-bold transition-all cursor-pointer"
                >
                  Previous
                </button>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  className="px-3 py-1 rounded border border-outline-variant/20 hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent text-xs font-bold transition-all cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
