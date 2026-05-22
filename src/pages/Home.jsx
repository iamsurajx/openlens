// src/pages/Home.jsx
import HeroSlider from '../components/HeroSlider'
import Services from './Services'
import SEO from '../components/SEO'

export default function Home({ dark }) {
  return (
    <>
      {/* SEO Work here */}
      <SEO
        title="Digital Your Business Performance Marketing | Lead Generation"

        description="Transform your presence with Leading digital marketing agency offering SEO, Meta Ads, Google Ads, branding, content marketing & lead generation services."

        keywords="digital marketing agency, digital marketing company, best marketing agencies, performance marketing agencies, top digital marketing companies"
      />



      {/*  */}
      <HeroSlider dark={dark} />
      <Services />
    </>
  )
}