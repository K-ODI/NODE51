import { HomeView } from "@/app/_views/home"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta("en", "/")

export default function Page() {
  return <HomeView lang="en" />
}
