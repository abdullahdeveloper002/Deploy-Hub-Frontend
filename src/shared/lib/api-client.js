// Calls this app's /api from the browser (Next.js forwards it to the backend).
// Returns the JSON answer (null when there is none), or throws an Error whose
// message is ready to show. `error.fields` holds per-field form errors.
export async function apiRequest(url, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(url, {
      method,
      ...(body !== undefined && { headers: { "content-type": "application/json" }, body: JSON.stringify(body) }),
    });
  } catch {
    throw new Error("Can't reach the server. Check your connection.");
  }

  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    const error = new Error(
      data?.error?.message ??
        (data ? "Something went wrong. Please try again." : "Can't reach the server. Is the backend running?"),
    );
    error.status = res.status;
    error.fields = data?.error?.fields ?? {};
    throw error;
  }
  return data;
}
