#!/usr/bin/env node
/*
 * Makes sure AllInOneAdmin is answering before the storefront starts.
 *
 * The catalogue is fetched from the CMS at request time, so starting this app
 * without it gives empty pages. If the CMS is a local Docker stack and it is
 * down, this starts it (Docker Desktop included) and waits until the feed
 * answers; if it is remote, it only reports that it is unreachable.
 *
 * Skip it with CMS_SKIP_CHECK=1, or use `yarn dev:offline`.
 */
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadEnv() {
  for (const file of [".env", ".env.local"]) {
    const path = join(ROOT, file);
    if (!existsSync(path)) continue;
    for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
      if (line.trimStart().startsWith("#")) continue;
      const match = /^\s*([\w.-]+)\s*=\s*(.*)?\s*$/.exec(line);
      if (!match) continue;
      let value = (match[2] ?? "").trim();
      if (/^(['"]).*\1$/.test(value)) value = value.slice(1, -1);
      if (process.env[match[1]] === undefined) process.env[match[1]] = value;
    }
  }
}

loadEnv();

if (process.env.CMS_SKIP_CHECK === "1") process.exit(0);

const CMS_URL = (process.env.CMS_API_URL ?? "http://127.0.0.1:8000").replace(/\/+$/, "");
const CMS_DIR = (process.env.CMS_DIR ?? join(homedir(), "Work", "AllInOneAdmin"))
  .replace(/^~(?=\/|$)/, homedir());
const COMPOSE = join(CMS_DIR, "docker-compose.yml");

const LOCAL_HOSTS = ["localhost", "127.0.0.1", "[::1]", "::1"];
const isLocal = LOCAL_HOSTS.includes(new URL(CMS_URL).hostname);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function cmsIsUp() {
  // A plain setTimeout, not AbortSignal.timeout: the latter is unref'd, so
  // while the CMS container is booting — the port is already bound by Docker
  // but nothing answers — node would see an empty event loop and exit 13
  // mid-await instead of waiting.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2000);

  try {
    const res = await fetch(`${CMS_URL}/api/sites`, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/** Resolves once the condition holds, or false after `attempts` × 2s. */
async function waitFor(check, attempts) {
  for (let i = 0; i < attempts; i++) {
    if (await check()) return true;
    await sleep(2000);
  }
  return false;
}

const dockerIsReady = async () =>
  spawnSync("docker", ["info"], { stdio: "ignore" }).status === 0;

function fail(message) {
  console.error(`ensure-cms: ${message}`);
  console.error("ensure-cms: `yarn dev:offline` menjalankan storefront tanpa pengecekan ini.");
  process.exit(1);
}

if (await cmsIsUp()) {
  console.log(`ensure-cms: CMS sudah jalan di ${CMS_URL}`);
  process.exit(0);
}

if (!isLocal) {
  fail(`${CMS_URL} tidak merespons. CMS remote tidak bisa dinyalakan dari sini.`);
}

if (!existsSync(COMPOSE)) {
  fail(`${CMS_URL} tidak merespons dan ${COMPOSE} tidak ditemukan. Set CMS_DIR ke folder AllInOneAdmin.`);
}

console.log(`ensure-cms: CMS belum jalan — menyalakan AllInOneAdmin dari ${CMS_DIR}`);

if (!(await dockerIsReady())) {
  console.log("ensure-cms: menunggu Docker Desktop…");
  spawn("open", ["-a", "Docker"], { stdio: "ignore", detached: true }).unref();

  if (!(await waitFor(dockerIsReady, 90))) {
    fail("Docker tidak siap setelah 3 menit.");
  }
}

const up = spawnSync("docker", ["compose", "-f", COMPOSE, "up", "-d"], { stdio: "inherit" });
if (up.status !== 0) fail("`docker compose up -d` gagal.");

console.log("ensure-cms: menunggu feed CMS siap…");

// First boot runs composer install, migrations and the seeders, so this is the
// slow path: 5 minutes of headroom rather than the usual few seconds.
if (!(await waitFor(cmsIsUp, 150))) {
  fail(`${CMS_URL} belum merespons setelah 5 menit. Cek: docker compose -f ${COMPOSE} logs -f app`);
}

console.log(`ensure-cms: CMS siap di ${CMS_URL}`);
