import { HomeView } from "@/app/_views/home"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("fr", "/")

export default function Page() {
  return <HomeView lang="fr" />
}
