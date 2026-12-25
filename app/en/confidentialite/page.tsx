import { PrivacyView } from "@/app/_views/privacy"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("en", "/confidentialite")

export default function Page() {
  return <PrivacyView lang="en" />
}
