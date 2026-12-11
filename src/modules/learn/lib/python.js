// The page's side of the Python runner (public/python-worker.js). One worker is
// kept for the whole visit, so Python is only loaded once.

const TIME_LIMIT_MS = 5000;

let worker = null;
let loaded = false;
let lastId = 0;
const runs = new Map(); // id -> { onMessage, timer }

export const pythonLoaded = () => loaded;

// Ends every waiting run with a message, and throws the worker away.
function stop(text) {
  worker?.terminate();
  worker = null;
  loaded = false;
  for (const run of runs.values()) {
    clearTimeout(run.timer);
    run.onMessage?.({ type: "log", level: "error", text });
    run.onMessage?.({ type: "done" });
  }
  runs.clear();
}

function startWorker() {
  const next = new Worker("/python-worker.js", { type: "module" });
  next.onmessage = ({ data }) => {
    const run = runs.get(data.id);
    if (!run) return;
    if (data.type === "start") {
      loaded = true;
      // The clock starts when the code does, not while Python is loading.
      run.timer = setTimeout(() => stop("Stopped: the code ran for too long. Is there an endless loop?"), TIME_LIMIT_MS);
    } else if (data.type === "done") {
      clearTimeout(run.timer);
      runs.delete(data.id);
    }
    run.onMessage?.(data);
  };
  next.onerror = () => stop("The code could not run.");
  return next;
}

// Runs `code`; `onMessage` gets { type: "start" | "log" | "done", level, text }.
// Returns a function that stops listening (the time limit still applies).
export function runPython(code, onMessage) {
  lastId += 1;
  const run = { onMessage, timer: null };
  runs.set(lastId, run);
  worker ??= startWorker();
  worker.postMessage({ id: lastId, code });
  return () => {
    run.onMessage = null;
  };
}
