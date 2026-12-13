import { languages } from '@/config/locales'
import HomeShell from '@/components/home/HomeShell'

export async function generateStaticParams() {
  return languages.map((lng) => ({ lng }))
}

export default async function HomePage({ params }) {
  const { lng } = await params
  return <HomeShell lng={lng} />
}
