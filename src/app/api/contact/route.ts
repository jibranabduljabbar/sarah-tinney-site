import { contactSchema } from "@/lib/validate";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? "Please check the form" }, { status: 400 });
  const { name, email, message, website } = parsed.data;
  if (website) return Response.json({ ok: true }); // quietly ignore bots

  const db = supabaseAdmin();
  if (db) {
    const { error } = await db.from("contact_messages").insert({ name, email, message });
    if (error) {
      console.error("[contact]", error.message);
      return Response.json({ error: "Sorry, that didn't send. Please email hello@sarahtinney.com.au instead." }, { status: 500 });
    }
  } else {
    console.info("[contact] Supabase not configured. Message from", email);
  }
  return Response.json({ ok: true, message: `Thanks ${name.split(" ")[0]}! Your message is on its way to Sarah.` });
}
