import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import ParallaxSection from "@/components/ui/ParallaxSection";


export default function Home() {
    return (
        <div className="flex flex-col gap-0 pb-20">

            <Hero />

            <ParallaxSection offset={30}>
                <About />
            </ParallaxSection>

            <ParallaxSection offset={-30}>
                <Experience />
            </ParallaxSection>

            <Projects />

            <Skills />

            <Contact />

        </div >
    );
}
