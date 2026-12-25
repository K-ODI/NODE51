import { LegalView } from "@/app/_views/legal"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("en", "/mentions-legales")

export default function Page() {
  return <LegalView lang="en" />
}
