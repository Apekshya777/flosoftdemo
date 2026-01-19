import { AboutHero } from "@/components/about/AboutHero";
import { StorySection } from "@/components/about/StorySection";
import { ValuesSection } from "@/components/about/ValuesSection";
import { TeamSection } from "@/components/about/TeamSection";

export const metadata = {
    title: "About Us | Flo Software",
    description: "Learn more about our mission to empower developers.",
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">
            <AboutHero />
            <StorySection />
            <ValuesSection />
            <TeamSection />
        </main>
    );
}
