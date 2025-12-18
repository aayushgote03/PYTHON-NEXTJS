"use client";
import { useState, useEffect, useCallback } from "react";

interface BackendResponse {
  status?: string;
  message: string;
}

export default function SanityCheck() {
  const [data, setData] = useState<BackendResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const checkBackend = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/python");
      const json = await res.json();
      setData(json);
    } catch (err) {
      setData({ message: "Error connecting to Python" });
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    checkBackend();
  }, [checkBackend]);

  return (
    <main style={{ padding: '2rem', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>Next.js + Python Sanity Check</h1>
      <button 
        onClick={checkBackend}
        style={{ padding: '10px 20px', cursor: 'pointer' }}
      >
        {loading ? "Calling Python..." : "Test Python Backend"}
      </button>

      {data && (
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px' }}>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </main>
  );
}