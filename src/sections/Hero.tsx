
import { FaGithub, FaLinkedin, FaArrowAltCircleDown } from "react-icons/fa";
import { FaSquareArrowUpRight } from "react-icons/fa6";
import AnimatedContent from '../components/ui/AnimatedContent';



import RotatingText from '../components/ui/RotatingWord';
import Orb from "../components/ui/Orb";


const technologies = [
    'React',
    'TypeScript',
    'Node.js',
    'PostgreSQL',
    'React Native',
    'AWS',
]


export default function Hero() {
    return (
        <AnimatedContent
            distance={100}
            direction="vertical"
            duration={1.20}
            ease="power3.out"
            blur={0.5}
            stagger={0.08}
            threshold={0.1}
        >
            <section
                id="home"
                className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32"
            >



                <div className="mx-auto grid w-full max-w-7xl items-center gap-5 lg:grid-cols-2">

                    <div>
                        <div className="mb-8 flex items-center gap-3">
                            <span className="h-2 w-2 rounded-full bg-[#36a99a]" />
                            <span className="text-xs uppercase tracking-[.2em] text-gray-400">
                                Full Stack Developer · Available for opportunities
                            </span>
                        </div>


                        {/*  from 1050px make the ring absolute for the top of the sectio and lowerhalf is seeing behind the section
                         */}

                        <div className="min-w-full flex flex-wrap items-center gap-x-3 overflow-hidden ">

                            <h1 className="w-fit max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-5xl">
                                Building digital
                            </h1>
                            <h1 className=" bg-[#036e65] px-2 rounded-[5px] w-fit max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-5xl">

                                <RotatingText
                                    texts={[
                                        'Websites.',
                                        'Products.',
                                        'Platforms.',
                                        'Solutions.',
                                    ]}
                                    effect="slide"
                                    direction="up"
                                    highlight
                                    highlightColor="#036e65"
                                    staggerFrom="last"
                                    staggerDuration={0.025}
                                    splitLevelClassName="overflow-hidden pb-1"
                                    rotationInterval={2000}
                                    splitBy="characters"
                                    blur={0.2}
                                    auto
                                    loop
                                    pauseOnHover={false}
                                />
                            </h1>
                        </div>

                        <p className="mt-8 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
                            I build modern web and mobile applications,
                            connecting thoughtful user experiences with
                            scalable backend systems.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            {technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full border border-white/10 
                                px-4 py-2 text-xs text-gray-300
                                bg-white/3
                                "
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <div className="mt-10 flex flex-wrap items-center gap-5">
                            <a
                                href="#projects"
                                className="inline-flex items-center gap-2 rounded-full bg-[#036e65] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#048477]"
                            >
                                Explore my work
                                <FaSquareArrowUpRight size={17} />
                            </a>

                            <a
                                href="#contact"
                                className="  flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-gray-300 hover:border-[#36a99a] animation duration-75                                 bg-white/3

                                
                                "
                            >
                                <p
                                    className=" animation duration-75 flex items-center gap-2"
                                >

                                    Get in touch
                                </p>
                            </a>
                        </div>

                        <div className="mt-12 flex caret-amber-500 items-center gap-5">
                            <a
                                href="https://github.com/Ssiry"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="GitHub"
                                className="text-gray-400 hover:text-white"
                            >
                                <FaGithub size={20} />
                            </a>

                            <a
                                href="https://linkedin.com/in/ssiry"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                                className="text-gray-400 hover:text-white"
                            >
                                {/* <Linkedin size={20} /> */}
                                {/* LinkedIn */}
                                <FaLinkedin size={20} />

                            </a>

                            <span className="h-px w-12 bg-white/20" />

                            <a
                                href="#about"
                                className="flex items-center gap-2 text-xs text-gray-500 hover:text-white"
                            >
                                Scroll to explore

                                <FaArrowAltCircleDown size={20} />

                            </a>
                        </div>
                    </div>


                    <div
                        className="relative hidden h-150 w-full lg:block"
                    // style={{  position: 'relative' }}
                    >
                        <Orb
                            colors={["#036e65", "#4cc2e9", "#36a99a", "#048477", "#036e65"]}
                            hoverIntensity={1}
                            trail={1}
                            rotateOnHover
                            followCursor
                            hue={0}
                            size={1}
                            glow={1}
                            bleed={1}
                            wobble={1}
                            highlight={1}
                            tiltX={0}
                            tiltY={0}
                            speed={1}
                            backgroundColor="#000000"
                            forceHoverState={false}
                            clickPulse
                            intro
                        />
                    </div>


                </div>

            </section>
        </AnimatedContent>
    )
}
