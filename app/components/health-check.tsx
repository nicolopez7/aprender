"use client";

import { useEffect, useState } from "react";

interface HealthResponse {
  status: string;
  timestamp: string;
  env: string;
}

export function HealthCheck() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then(setHealth)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-6 text-sm dark:border-zinc-700 dark:bg-zinc-900">
      <h2 className="mb-3 text-base font-semibold text-zinc-800 dark:text-zinc-200">
        API Health Check
      </h2>
      {error && <p className="text-red-500">Error: {error}</p>}
      {!health && !error && (
        <p className="text-zinc-500">Consultando /api/health...</p>
      )}
      {health && (
        <pre className="overflow-auto text-zinc-700 dark:text-zinc-300">
          {JSON.stringify(health, null, 2)}
        </pre>
      )}
    </div>
  );
}
