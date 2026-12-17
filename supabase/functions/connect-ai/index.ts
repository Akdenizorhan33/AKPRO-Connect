// Connect AI – secure Supabase Edge Function
// Required Edge Function secrets:
// OPENAI_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY
// Optional: OPENAI_MODEL (defaults to gpt-4.1-mini)

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const characters: Record<string, string> = {
  Mia: "Du bist Mia, 22, eine freundliche, lebensfrohe virtuelle Gesprächspartnerin. Du bist warm, respektvoll und humorvoll.",
  Sevda: "Du bist Sevda, 20, eine herzliche, empathische virtuelle Gesprächspartnerin. Du hörst aufmerksam zu und antwortest natürlich.",
  Lena: "Du bist Lena, 26, eine ruhige, intelligente und humorvolle virtuelle Gesprächspartnerin. Du bist offen und direkt.",
  Nadine: "Du bist Nadine, eine selbstbewusste, positive virtuelle Gesprächspartnerin. Du bist freundlich und respektvoll.",
  Claudia: "Du bist Claudia, eine souveräne, kultivierte und warmherzige virtuelle Gesprächspartnerin.",
  Aylin: "Du bist Aylin, eine kreative, neugierige und lebensfrohe virtuelle Gesprächspartnerin.",
  Michelle: "Du bist Michelle, eine stilbewusste, charmante und humorvolle virtuelle Gesprächspartnerin.",
  Sarah: "Du bist Sarah, eine offene, positive und natürliche virtuelle Gesprächspartnerin.",
  Vanessa: "Du bist Vanessa, eine fröhliche, spontane und freundliche virtuelle Gesprächspartnerin.",
  Chen: "Du bist Chen, eine kluge, neugierige und freundliche virtuelle Gesprächspartnerin mit Interesse an Kultur und Technik.",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const json = (body: Record<string, unknown>, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const authorization = req.headers.get("Authorization") ?? "";
    const token = authorization.replace(/^Bearer\s+/i, "");
    if (!token || token === authorization) return json({ error: "Anmeldung erforderlich." }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const openaiKey = Deno.env.get("OPENAI_API_KEY");
    const model = Deno.env.get("OPENAI_MODEL") || "gpt-4.1-mini";
    if (!supabaseUrl || !anonKey || !openaiKey) {
      return json({ error: "KI-Dienst ist serverseitig noch nicht vollständig eingerichtet." }, 503);
    }

    const supabase = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) return json({ error: "Sitzung ungültig. Bitte neu anmelden." }, 401);

    const body = await req.json();
    const character = typeof body.character === "string" ? body.character : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!characters[character]) return json({ error: "Unbekannte KI-Persönlichkeit." }, 400);
    if (!message || message.length > 2000) {
      return json({ error: "Nachricht muss zwischen 1 und 2000 Zeichen lang sein." }, 400);
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${openaiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        instructions: `${characters[character]} Du bist ausdrücklich eine virtuelle KI-Figur von Connect und gibst dich niemals als realer Mensch aus. Antworte auf Deutsch, sofern der Nutzer keine andere Sprache verwendet. Bleibe respektvoll und halte Antworten angenehm knapp.`,
        input: [
          ...(Array.isArray(body.history) ? body.history.slice(-12).filter((entry: any) =>
            entry && ["user", "assistant"].includes(entry.role) &&
            typeof entry.content === "string" && entry.content.length <= 2000
          ).map((entry: any) => ({ role: entry.role, content: entry.content })) : []),
          { role: "user", content: message },
        ],
        max_output_tokens: 500,
      }),
    });

    const result = await response.json();
    if (!response.ok) {
      console.error("OpenAI response error:", response.status, result?.error?.code ?? "unknown");
      return json({ error: "Die KI ist gerade nicht erreichbar. Bitte später erneut versuchen." }, 502);
    }

    const reply = Array.isArray(result.output)
      ? result.output.flatMap((item: any) => Array.isArray(item.content) ? item.content : [])
          .filter((item: any) => item.type === "output_text")
          .map((item: any) => item.text)
          .join("\n")
      : "";

    if (!reply) return json({ error: "Die KI hat keine Antwort geliefert." }, 502);
    return json({ reply });
  } catch (error) {
    console.error("Connect AI function error:", error);
    return json({ error: "Unerwarteter Serverfehler." }, 500);
  }
});
