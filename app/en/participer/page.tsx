import { ParticipateView } from "@/app/_views/participate"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("en", "/participer")

export default function Page() {
  return <ParticipateView lang="en" />
}
