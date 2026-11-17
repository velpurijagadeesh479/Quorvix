import { spawn } from "node:child_process";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const COLORS = {
  reset: "\x1b[0m",
  eureka: "\x1b[35m",    // Magenta
  gateway: "\x1b[36m",   // Cyan
  auth: "\x1b[32m",      // Green
  content: "\x1b[33m",   // Yellow
  access: "\x1b[34m",    // Blue
  usage: "\x1b[95m",     // Bright Magenta
  frontend: "\x1b[92m",  // Bright Green
};

const isWin = process.platform === "win32";

const services = [
  {
    name: "EUREKA",
    color: COLORS.eureka,
    command: "java",
    args: ["-jar", path.join("backend", "eureka-server", "target", "eureka-server-1.0.0.jar")],
  },
  {
    name: "GATEWAY",
    color: COLORS.gateway,
    command: "java",
    args: ["-jar", path.join("backend", "api-gateway", "target", "api-gateway-1.0.0.jar")],
  },
  {
    name: "AUTH",
    color: COLORS.auth,
    command: "java",
    args: ["-jar", path.join("backend", "auth-service", "target", "auth-service-1.0.0-SNAPSHOT.jar")],
  },
  {
    name: "CONTENT",
    color: COLORS.content,
    command: "java",
    args: ["-jar", path.join("backend", "content-service", "target", "content-service-1.0.0-SNAPSHOT.jar")],
  },
  {
    name: "ACCESS",
    color: COLORS.access,
    command: "java",
    args: ["-jar", path.join("backend", "access-service", "target", "access-service-1.0.0.jar")],
  },
  {
    name: "USAGE",
    color: COLORS.usage,
    command: "java",
    args: ["-jar", path.join("backend", "usage-service", "target", "usage-service-1.0.0.jar")],
  },
  {
    name: "FRONTEND",
    color: COLORS.frontend,
    command: isWin ? "npm.cmd" : "npm",
    args: ["--prefix", "frontend", "run", "dev"],
  },
];

const children = [];

function pipeLogs(stream, prefix, color) {
  if (!stream) return;
  let buffer = "";
  stream.on("data", (chunk) => {
    buffer += chunk.toString();
    const lines = buffer.split("\n");
    buffer = lines.pop();
    for (const line of lines) {
      if (line.trim().length > 0) {
        console.log(`${color}[${prefix}]${COLORS.reset} ${line}`);
      }
    }
  });
}

function startService(service) {
  console.log(`${service.color}>>> Starting ${service.name}...${COLORS.reset}`);

  // Using shell: true so Windows can resolve .cmd and path arguments natively
  const child = spawn(service.command, service.args, {
    cwd: __dirname,
    shell: true,
  });

  pipeLogs(child.stdout, service.name, service.color);
  pipeLogs(child.stderr, service.name, service.color);

  child.on("error", (err) => {
    console.error(`${service.color}[${service.name}] Error: ${err.message}${COLORS.reset}`);
  });

  child.on("exit", (code) => {
    console.log(`${service.color}[${service.name}] Exited with code ${code}${COLORS.reset}`);
  });

  children.push(child);
}

function shutdown() {
  console.log("\n>>> Terminating all Quorvix services...");
  for (const child of children) {
    try {
      if (isWin && child.pid) {
        spawn("taskkill.exe", ["/pid", String(child.pid), "/f", "/t"]);
      } else {
        child.kill("SIGTERM");
      }
    } catch {}
  }
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

console.log("\n=======================================================");
console.log("  QUORVIX: Starting All Microservices and Frontend  ");
console.log("=======================================================\n");

for (const svc of services) {
  startService(svc);
}
