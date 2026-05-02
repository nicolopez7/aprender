import { HealthCheck } from "./components/health-check";

export default function Home() {
  const serverDate = new Date().toISOString();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8">
      <main className="flex w-full max-w-lg flex-col items-center gap-8">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Cursos - Hola Mundo
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Fecha del servidor (SSR):{" "}
          <time className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
            {serverDate}
          </time>
        </p>
        <HealthCheck />
      </main>
    </div>
  );
}
