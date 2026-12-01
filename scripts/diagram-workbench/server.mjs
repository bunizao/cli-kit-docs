// Local workbench for snippets/unicorn-diagrams.jsx.
// Serves a preview page, pushes a reload event when the snippet changes,
// and appends reviewer notes to feedback.md.
import { createServer } from "node:http";
import { readFile, appendFile } from "node:fs/promises";
import { watch } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const snippetPath = resolve(here, "../../snippets/unicorn-diagrams.jsx");
const feedbackPath = join(here, "feedback.md");
const port = Number(process.env.PORT || 4377);

const clients = new Set();
let debounce;
watch(snippetPath, () => {
  clearTimeout(debounce);
  debounce = setTimeout(() => {
    for (const res of clients) res.write(`data: change\n\n`);
  }, 80);
});

function readBody(req) {
  return new Promise((ok, fail) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => ok(body));
    req.on("error", fail);
  });
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/") {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(await readFile(join(here, "index.html")));
    return;
  }

  if (url.pathname === "/snippet") {
    res.writeHead(200, { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" });
    res.end(await readFile(snippetPath));
    return;
  }

  if (url.pathname === "/events") {
    res.writeHead(200, {
      "content-type": "text/event-stream",
      "cache-control": "no-store",
      connection: "keep-alive",
    });
    res.write(`data: hello\n\n`);
    clients.add(res);
    req.on("close", () => clients.delete(res));
    return;
  }

  if (url.pathname === "/feedback" && req.method === "POST") {
    const { specimen, text, quote, theme, width } = JSON.parse(await readBody(req));
    const stamp = new Date().toISOString().replace("T", " ").slice(0, 19);
    const lines = [
      `## ${stamp} · ${specimen} (${theme}, ${width}px)`,
      quote ? `> ${quote.replace(/\n+/g, " ")}` : null,
      text.trim(),
      "",
    ].filter((l) => l !== null);
    await appendFile(feedbackPath, lines.join("\n") + "\n");
    res.writeHead(204);
    res.end();
    return;
  }

  res.writeHead(404);
  res.end("not found");
});

server.listen(port, () => {
  console.log(`diagram workbench on http://localhost:${port}`);
  console.log(`watching ${snippetPath}`);
  console.log(`notes go to ${feedbackPath}`);
});
