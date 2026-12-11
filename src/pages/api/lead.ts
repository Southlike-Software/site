import type { APIRoute } from "astro";
export const prerender = false;
import { z } from "zod";
import { getConvex } from "../../lib/convex";
import { api } from "../../../convex/_generated/api";

// Campos opcionais chegam como "" no FormData; tratamos como ausentes.
const optional = (max: number) =>
  z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    z.string().trim().max(max).optional(),
  );

const phoneDigits = (value: string) => {
  let digits = value.replace(/\D/g, "");
  if (digits.length >= 12 && digits.startsWith("55")) digits = digits.slice(2);
  return digits;
};

const LeadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().min(1).max(160),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine((value) => [10, 11].includes(phoneDigits(value).length)),
  leadVolume: z.string().trim().min(1).max(40),
  // Campo do formulário antigo (imobiliárias). Os formulários novos não perguntam.
  avgResponseTime: optional(40),
  email: z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    z.email().max(200).optional(),
  ),
  segment: optional(60),
  tool: optional(80),
  toolOther: optional(80),
  pain: optional(80),
  projectFor: optional(60),
  salesModel: optional(60),
  message: optional(1000),
  page: optional(200),
  redirect: optional(200),
  // Honeypot: pessoas não veem este campo.
  website: optional(200),
});

// Só caminhos internos, para o formulário não virar redirecionador aberto.
const safePath = (value: string | undefined, fallback: string) =>
  value && /^\/(?!\/)[\w\-./]*$/.test(value) ? value : fallback;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

export const POST: APIRoute = async ({ request, redirect }) => {
  const wantsJson = (request.headers.get("accept") ?? "").includes("application/json");
  let page = "/";

  try {
    const form = await request.formData();
    const data = Object.fromEntries(form.entries());
    page = safePath(typeof data.page === "string" ? data.page : undefined, "/");

    const parsed = LeadSchema.safeParse(data);
    if (!parsed.success) {
      const fields = Object.fromEntries(
        parsed.error.issues.map((issue) => [String(issue.path[0]), "invalid"]),
      );
      if (wantsJson) return json({ ok: false, error: "Dados inválidos", fields }, 400);
      return redirect(`${page}?erro=1#formulario`, 303);
    }

    const { redirect: redirectTo, website, toolOther, page: _page, ...fields } = parsed.data;
    const thanks = safePath(redirectTo, "/obrigado");

    // Robô preencheu o honeypot: responde como sucesso e descarta.
    if (website) return wantsJson ? json({ ok: true, redirect: thanks }) : redirect(thanks, 303);

    const lead = {
      ...fields,
      // O bot do Discord exibe este campo e não aceita valor vazio.
      avgResponseTime: fields.avgResponseTime ?? "não informado",
      tool: fields.tool && toolOther ? `${fields.tool.replace(/\s*\(especificar\)/, "")}: ${toolOther}` : fields.tool,
      page,
    };

    // Deploys de preview da Vercel não gravam: assim dá para testar o fluxo do
    // formulário num preview sem criar lead de teste na base de produção (e sem
    // disparar o aviso no Discord). Em produção e no dev local com CONVEX_URL,
    // grava normalmente.
    const dryRun = process.env.VERCEL_ENV === "preview";
    if (dryRun) {
      console.warn("[/api/lead] preview: lead validado, não gravado", { page, segment: lead.segment });
    } else {
      await getConvex().mutation(api.leads.create, {
        ...lead,
        secret: import.meta.env.LEADS_INGEST_SECRET ?? "",
        userAgent: request.headers.get("user-agent") ?? undefined,
        referer: request.headers.get("referer") ?? undefined,
        ip: request.headers.get("x-forwarded-for") ?? undefined,
      });
    }

    return wantsJson ? json({ ok: true, redirect: thanks }) : redirect(thanks, 303);
  } catch (err) {
    console.error("/api/lead error", err);
    if (wantsJson) return json({ ok: false, error: "Erro interno" }, 500);
    return redirect(`${page}?erro=1#formulario`, 303);
  }
};
