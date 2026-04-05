import { Hero } from '@/components/sections/hero'
import { Features } from '@/components/sections/features'
import { TechStack } from '@/components/sections/tech-stack'
import { Cta } from '@/components/sections/cta'

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Features />
      <TechStack />
      <Cta />
    </div>
  )
}
