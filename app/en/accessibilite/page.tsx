import { AccessibiliteView } from "@/app/_views/accessibilite"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("en", "/accessibilite")

export default function Page() {
  return <AccessibiliteView lang="en" />
}
