import { HeroSections } from "@/components/HeroSections"
import { FeaturesSections } from "@/components/FeaturesSections"
import { AboutSection } from "../components/AboutSection"
import { CTASections } from "../components/CTASections"

export const Home = () => {
    return (
        <div>
            <HeroSections />
            <FeaturesSections />
            <AboutSection />
            <CTASections />
        </div>
)}