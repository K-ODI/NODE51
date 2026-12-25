import { FaqView } from "@/app/_views/faq"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("en", "/faq")

export default function Page() {
  return <FaqView lang="en" />
}
