import { ProgrammeView } from "@/app/_views/programme"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("en", "/programme")
export const dynamic = "force-dynamic"

export default function Page() {
  return <ProgrammeView lang="en" />
}
