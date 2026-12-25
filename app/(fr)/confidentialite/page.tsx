import { PrivacyView } from "@/app/_views/privacy"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("fr", "/confidentialite")

export default function Page() {
  return <PrivacyView lang="fr" />
}
