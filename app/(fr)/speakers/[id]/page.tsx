import { SpeakerView } from "@/app/_views/speaker"

export const metadata = { title: "Speaker | NODE 51" }
export const dynamic = "force-dynamic"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <SpeakerView lang="fr" id={(await params).id} />
}
