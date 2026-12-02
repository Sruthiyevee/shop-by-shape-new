const API_BASE = (
  process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000/api"
).replace(/\/+$/, "");

export function getSessionId(): string {
  if (typeof window === "undefined") return "server-session";
  let sid = sessionStorage.getItem("shop_by_shape_session_id");
  if (!sid) {
    sid = typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `sess_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    sessionStorage.setItem("shop_by_shape_session_id", sid);
  }
  return sid;
}

export async function calculateShape(data: any) {
  const res = await fetch(`${API_BASE}/calculate-shape`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to calculate shape");
  return res.json();
}

export async function getPalette(data: any) {
  const res = await fetch(`${API_BASE}/get-palette`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to get palette");
  return res.json();
}

export async function getRecommendations(data: any) {
  const payload = {
    ...data,
    session_id: data.session_id || getSessionId(),
  };

  const res = await fetch(`${API_BASE}/recommendations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to get recommendations");
  return res.json();
}

export async function logInteraction(data: {
  session_id?: string;
  event_type: string;
  product_id?: string | number;
  product_name?: string;
  retailer?: string;
  metadata?: any;
}) {
  try {
    const sid = data.session_id || getSessionId();
    await fetch(`${API_BASE}/dataset/interaction`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, session_id: sid }),
    });
  } catch (err) {
    // Non-blocking telemetry
    console.warn("Could not log anonymous interaction:", err);
  }
}

export async function getAdminDatasetStats(adminKey: string) {
  const res = await fetch(`${API_BASE}/admin/dataset/stats`, {
    headers: { "X-Admin-Key": adminKey },
  });
  if (!res.ok) {
    if (res.status === 401) throw new Error("Invalid Admin API Key");
    throw new Error("Failed to fetch dataset statistics");
  }
  return res.json();
}

export function getDatasetExportUrl(adminKey: string, format: "csv" | "json" = "csv"): string {
  return `${API_BASE}/admin/dataset/export?format=${format}&admin_key=${encodeURIComponent(adminKey)}`;
}
