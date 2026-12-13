import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null | undefined;

/** Server side client using the service role key. Returns null until Supabase is configured. */
export function supabaseAdmin(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  client = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
  return client;
}

export type OrderRecord = {
  provider: "stripe" | "paypal";
  provider_ref: string;
  email: string | null;
  name: string | null;
  currency: string;
  subtotal_cents: number;
  shipping_cents: number;
  total_cents: number;
  items: { id: number; title: string; format: string; qty: number; unit_cents: number }[];
  shipping_address: unknown;
  status: string;
};

export async function saveOrder(order: OrderRecord) {
  const db = supabaseAdmin();
  if (!db) {
    console.info("[orders] Supabase not configured, order not stored:", order.provider, order.provider_ref);
    return;
  }
  const { error } = await db.from("orders").upsert(order, { onConflict: "provider,provider_ref" });
  if (error) console.error("[orders] failed to save", error.message);
}
