import HeroSlider from '@/components/home/HeroSlider'
import WeOffer from '@/components/home/WeOffer'
import AboutSection from '@/components/home/AboutSection'    
import Industries from '@/components/home/Industries'   
import OurPartners from '@/components/home/OurPartners'
import WhyPCHelper from '@/components/home/WhyPCHelper'

// 2. Ensure the function is marked as default export properly
export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <AboutSection />
      <WeOffer />
      <OurPartners />
      <WhyPCHelper />
      {/* <DrivingResults /> */}
      <Industries />
    </>
  )
}