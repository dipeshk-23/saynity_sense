"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import HistoryTable from "@/components/HistoryTable";
import { supabase, hasSupabaseCreds } from "@/lib/supabase";

export default function HistoryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    if (!hasSupabaseCreds) {
      if (typeof window !== "undefined") {
        const history = JSON.parse(localStorage.getItem("saynity_history") || "[]");
        setItems(history);
      }
      setLoading(false);
      return;
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      let query = supabase.from("generations").select("*").order("created_at", { ascending: false });

      // If user is authenticated, we show only their history, otherwise all recent public/demo queries
      if (user) {
        query = query.eq("user_id", user.id);
      }

      const { data, error } = await query;
      if (error) throw error;
      setItems(data || []);
    } catch (err) {
      console.error("Failed to load history:", err);
      // Fallback to local storage if DB query fails
      if (typeof window !== "undefined") {
        const history = JSON.parse(localStorage.getItem("saynity_history") || "[]");
        setItems(history);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClearItem = async (id: string) => {
    if (confirm("Are you sure you want to delete this log?")) {
      const filtered = items.filter((item) => item.id !== id);
      setItems(filtered);

      if (typeof window !== "undefined") {
        localStorage.setItem("saynity_history", JSON.stringify(filtered));
      }

      if (hasSupabaseCreds) {
        try {
          await supabase.from("generations").delete().eq("id", id);
        } catch (err) {
          console.error("Failed to delete generation row:", err);
        }
      }
    }
  };

  const handleClearAll = async () => {
    if (confirm("Are you sure you want to clear your entire history? This cannot be undone.")) {
      setItems([]);
      if (typeof window !== "undefined") {
        localStorage.removeItem("saynity_history");
      }

      if (hasSupabaseCreds) {
        try {
          const { data: { user } } = await supabase.auth.getUser();
          if (user) {
            await supabase.from("generations").delete().eq("user_id", user.id);
          }
        } catch (err) {
          console.error("Failed to clear generations database:", err);
        }
      }
    }
  };

  return (
    <div className="bg-[#060a07] text-[#dfe4dc] min-h-screen font-body-md">
      <Header />

      <main className="max-w-4xl mx-auto py-12 px-6 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-on-surface">Communication History</h1>
          <p className="text-sm text-on-surface-variant">
            View all messages you've generated and quickly copy them to your clipboard.
          </p>
        </div>

        {loading ? (
          <div className="p-12 text-center text-on-surface-variant text-sm">
            Loading your logs...
          </div>
        ) : (
          <HistoryTable
            items={items}
            onClearItem={handleClearItem}
            onClearAll={handleClearAll}
          />
        )}
      </main>
    </div>
  );
}
