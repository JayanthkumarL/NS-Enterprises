import { AboutHero } from '../components/about/AboutHero'
import { FounderSection } from '../components/about/FounderSection'
import { OfficeSection } from '../components/about/OfficeSection'
import { CtaSection } from '../components/home/CtaSection'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function About({ onOpenEnquiry }) {
  useDocumentMeta({
    title: 'About & Hoodi Office | N.S. Enterprises — Bangalore',
    description:
      'N.S. Enterprises has been serving Hoodi and East Bangalore since 1996. Visit our Whitefield Road office Monday to Saturday, 9:30 AM to 6:30 PM.',
  })

  return (
    <>
      <AboutHero />
      <FounderSection onOpenEnquiry={onOpenEnquiry} />
      <OfficeSection />
      <CtaSection onOpenEnquiry={onOpenEnquiry} />
    </>
  )
}
