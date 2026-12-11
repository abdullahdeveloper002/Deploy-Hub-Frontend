// localStorage that never throws: it can be blocked (private mode, settings),
// and then the app still works, it just doesn't remember.
export function readStored(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

// null removes the key.
export function writeStored(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {}
}
