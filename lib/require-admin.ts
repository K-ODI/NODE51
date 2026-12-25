import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { verifySession } from "@/lib/admin-auth"
import { getSupabaseAdmin } from "@/lib/supabase-admin"

/**
 * Seul accès à la base pour l'admin : session signée ET compte toujours existant.
 * Supprimer un utilisateur coupe donc son accès aussitôt, même si son nom est recréé ensuite.
 */
export async function adminDb() {
  const session = await verifySession((await cookies()).get("admin_session")?.value)
  if (!session) redirect("/admin/login")
  const db = getSupabaseAdmin()
  // Compte de secours défini dans les variables d'environnement (voir admin/login/actions.ts)
  if (!db || (process.env.ADMIN_PASSWORD && session.user === (process.env.ADMIN_USER || "admin"))) return db

  const { data } = await db.from("admin_users").select("created_at").eq("username", session.user).maybeSingle()
  if (!data || Math.floor(Date.parse(data.created_at) / 1000) > session.since) redirect("/admin/login")
  return db
}
