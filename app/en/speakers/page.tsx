import { SpeakersView } from "@/app/_views/speakers"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("en", "/speakers")
export const dynamic = "force-dynamic"

export default function Page() {
  return <SpeakersView lang="en" />
}
