import { PresseView } from "@/app/_views/presse"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("fr", "/presse")
export const dynamic = "force-dynamic"

export default function Page() {
  return <PresseView lang="fr" />
}
