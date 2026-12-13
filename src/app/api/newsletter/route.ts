import { newsletterSchema } from "@/lib/validate";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? "Please check your email" }, { status: 400 });
  const { email, name, list } = parsed.data;
  const db = supabaseAdmin();
  if (db) {
    const { error } = await db.from("subscribers").upsert({ email: email.toLowerCase(), name: name || null, list }, { onConflict: "email,list" });
    if (error) {
      console.error("[newsletter]", error.message);
      return Response.json({ error: "Sorry, something went wrong. Please try again." }, { status: 500 });
    }
  }
  const first = name?.split(" ")[0];
  return Response.json({ ok: true, message: first ? `You're in, ${first}! Keep an eye on your inbox.` : "You're in! Keep an eye on your inbox." });
}
