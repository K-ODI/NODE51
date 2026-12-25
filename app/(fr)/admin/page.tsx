import { adminDb } from "@/lib/require-admin"
import { AdminDashboard, type AdminData } from "@/components/admin/admin-dashboard"

export const dynamic = "force-dynamic"

type Row = Record<string, string | null>

/** Toutes les lignes d'une table de formulaires (Supabase en renvoie 1 000 au plus par requête). */
async function allRows(db: NonNullable<Awaited<ReturnType<typeof adminDb>>>, table: string): Promise<Row[]> {
  const rows: Row[] = []
  for (;;) {
    const { data, error } = await db
      .from(table)
      .select("*")
      .order("created_at", { ascending: false })
      .order("id")
      .range(rows.length, rows.length + 999)
    // Table hackathon pas encore créée : liste vide. Toute autre erreur est affichée plutôt qu'un export incomplet.
    if (error && error.code !== "PGRST205") throw new Error(`${table} : ${error.message}`)
    if (!data?.length) return rows
    rows.push(...data.map((r) => ({ ...r, table })))
    if (data.length < 1000) return rows
  }
}

export default async function AdminPage() {
  const supabase = await adminDb()
  if (!supabase) {
    return (
      <main className="min-h-screen bg-background text-foreground p-8">
        <p className="text-destructive font-mono">Backend non configuré (Supabase).</p>
      </main>
    )
  }

  const [submissions, subs, partners, speakersRes, pressRes, mediaRes, sessionsRes, adminsRes, hackathons] = await Promise.all([
    allRows(supabase, "contact_submissions"),
    allRows(supabase, "newsletter_subscribers"),
    allRows(supabase, "partner_submissions"),
    supabase.from("speakers").select("*").order("sort", { ascending: true }).limit(300),
    supabase.from("press_releases").select("*").order("published_at", { ascending: false }).limit(200),
    supabase.from("media_contacts").select("*").order("sort", { ascending: true }).limit(100),
    supabase
      .from("sessions")
      .select("id,title,day,start_time,end_time,stage,format,description,published,speaker_id,speakers(name)")
      .order("day", { ascending: true })
      .order("start_time", { ascending: true })
      .limit(300),
    supabase.from("admin_users").select("id,username,created_at").order("created_at", { ascending: true }).limit(100),
    allRows(supabase, "hackathon_registrations"),
  ])

  // contact_submissions reçoit aussi les préinscriptions et, en secours, les hackathons : tri par préfixe du sujet.
  const about = (prefix: string) => submissions.filter((c) => c.interest?.startsWith(prefix))
  const registrations = about("Préinscription · ")
  const savedHackathons = about("Hackathon · ")

  const data: AdminData = {
    contacts: submissions.filter((c) => !registrations.includes(c) && !savedHackathons.includes(c)),
    registrations: registrations.map((c) => {
      // Format écrit par components/register-form.tsx
      const [, profile, pass] = c.interest!.split(" · ")
      const [, country, language, message] = c.message?.match(/^Pays : (.*)\nLangue : (\w+)\n?([\s\S]*)$/) ?? [null, null, null, c.message]
      return { ...c, profile, pass: pass?.replace("Pass ", "") ?? null, country, language, message }
    }),
    subs,
    partners,
    speakers: speakersRes.data ?? [],
    press: pressRes.data ?? [],
    media: mediaRes.data ?? [],
    sessions: (sessionsRes.data as unknown as AdminData["sessions"]) ?? [],
    admins: adminsRes.data ?? [],
    hackathon: [
      ...hackathons,
      ...savedHackathons.map((c) => ({ ...c, hackathon: c.interest!.replace("Hackathon · ", ""), team_name: c.company, profile: null })),
    ],
  }

  return <AdminDashboard data={data} />
}
