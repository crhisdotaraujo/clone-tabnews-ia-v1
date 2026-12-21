import { spawn } from "node:child_process";
import { once } from "node:events";

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30_000;

// Sobe o build de produção (gerado por `next build` antes do Vitest) e espera
// o servidor responder antes de liberar os testes.
export default async function setup({ provide }) {
  const server = spawn("npx", ["next", "start", "--port", String(PORT)], {
    stdio: ["ignore", "inherit", "inherit"],
    // Grupo de processos próprio: o `next start` cria um processo filho
    // (next-server), e precisamos encerrar os dois ao final dos testes.
    detached: true,
  });

  try {
    await waitForServer(server);
  } catch (error) {
    stopServer(server);
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return async () => {
    if (server.exitCode === null) {
      const exited = once(server, "exit");
      stopServer(server);
      await exited;
    }
  };
}

function stopServer(server) {
  try {
    // PID negativo envia o sinal para todo o grupo de processos.
    process.kill(-server.pid, "SIGTERM");
  } catch {
    // O grupo já foi encerrado.
  }
}

async function waitForServer(server) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `O servidor do Next.js encerrou com o código ${server.exitCode}. ` +
          "Rode `npm run build` antes dos testes.",
      );
    }

    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(
    `O servidor do Next.js não respondeu em ${STARTUP_TIMEOUT_MS / 1000}s.`,
  );
}
