
import { useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import {
    FaBriefcase,
    FaCode,
    FaLaptopCode,
    // FaArrowUpRightFromSquare,
    FaCircleCheck,
} from "react-icons/fa6";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const experiences = [
    {
        period: "May 2022 — Present",
        role: "Freelance Developer",
        company: "Independent · Remote",
        type: "Professional Experience",
        description:
            "Building web and mobile applications, turning ideas into practical digital products. Working across frontend, backend, and mobile development while focusing on clean architecture, usability, and reliable functionality.",
        responsibilities: [
            "Develop responsive web applications using React and Next.js.",
            "Build backend services and REST APIs with Node.js and Express.",
            "Develop cross-platform mobile applications using React Native and Expo.",
            "Integrate databases, authentication, and third-party services.",
            "Solve technical challenges and improve application performance.",
        ],
        technologies: [
            "React",
            "Next.js",
            "TypeScript",
            "Node.js",
            "Express",
            "React Native",
            "Expo",
            "PostgreSQL",
            "MongoDB",
        ],
    },
];

const highlights = [
    {
        icon: FaCode,
        title: "Full Stack Development",
        description: "From user interfaces to backend architecture and APIs.",
    },
    {
        icon: FaLaptopCode,
        title: "Mobile Development",
        description: "Building cross-platform mobile experiences.",
    },
    {
        icon: FaBriefcase,
        title: "Problem Solving",
        description: "Turning complex requirements into practical solutions.",
    },
];

export default function Experience() {
    const sectionRef = useRef<HTMLElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const section = sectionRef.current;
            if (!section) return;

            if (glowRef.current) {
                gsap.set(glowRef.current, {
                    xPercent: -50,
                    yPercent: -50,
                    opacity: 0,
                });
            }

            gsap.from(".experience-reveal", {
                opacity: 0,
                y: 35,
                duration: 0.8,
                stagger: 0.12,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                },
            });

            gsap.from(".timeline-line", {
                scaleY: 0,
                transformOrigin: "top",
                duration: 1.5,
                ease: "power3.inOut",
                scrollTrigger: {
                    trigger: ".timeline-container",
                    start: "top 70%",
                    end: "bottom 70%",
                    scrub: 1,
                },
            });

            gsap.to(".experience-orb", {
                y: -25,
                scale: 1.1,
                duration: 4,
                stagger: 1,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });
        },
        { scope: sectionRef }
    );

    const handlePointerMove = (
        event: ReactPointerEvent<HTMLElement>
    ) => {
        if (!glowRef.current || event.pointerType === "touch") return;

        const rect = event.currentTarget.getBoundingClientRect();

        gsap.to(glowRef.current, {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            overwrite: "auto",
        });
    };

    const handlePointerLeave = () => {
        if (!glowRef.current) return;

        gsap.to(glowRef.current, {
            opacity: 0,
            duration: 0.5,
        });
    };

    return (
        <section
            ref={sectionRef}
            id="experience"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative isolate overflow-hidden px-6 py-24 md:py-32"
        >
            {/* Background */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="experience-orb absolute -left-32 top-20 h-87.5 w-87.5rounded-full bg-[#036e65]/20 blur-[110px]" />

                <div className="experience-orb absolute -right-32 top-1/3 h-100 w-100 rounded-full bg-[#36a99a]/10 blur-[120px]" />

                <div className="experience-orb absolute bottom-0 left-1/3 h-75 w-75 rounded-full bg-[#036e65]/10 blur-[100px]" />

                {/* Grid */}
                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage: `
                            linear-gradient(rgba(54,169,154,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(54,169,154,0.5) 1px, transparent 1px)
                        `,
                        backgroundSize: "45px 45px",
                    }}
                />

                {/* Cursor glow */}
                <div
                    ref={glowRef}
                    className="absolute left-0 top-0 h-87.5 w-87.5 rounded-full bg-[#36a99a]/10 opacity-0 blur-[100px]"
                />
            </div>

            <div className="relative z-10 mx-auto max-w-7xl">

                {/* Header */}
                <div className="max-w-3xl">
                    <p className="experience-reveal text-sm font-medium tracking-[0.25em] text-[#36a99a]">
                        04 / EXPERIENCE
                    </p>

                    <h2 className="experience-reveal mt-6 text-4xl font-semibold tracking-tight text-white md:text-6xl">
                        Where ideas meet
                        <span className="block text-[#36a99a]">
                            experience.
                        </span>
                    </h2>

                    <p className="experience-reveal mt-6 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
                        My journey is driven by curiosity, challenges,
                        and a passion for building digital products.
                        Every project is an opportunity to learn,
                        improve, and create something meaningful.
                    </p>
                </div>

                {/* Timeline */}
                <div className="timeline-container relative mt-20">

                    {/* Timeline line */}
                    <div className="absolute left-4.75 top-0 hidden h-full w-px bg-white/10 md:block">
                        <div className="timeline-line h-full w-full origin-top bg-linear-to-b from-[#36a99a] via-[#036e65] to-transparent" />
                    </div>

                    {experiences.map((experience) => (
                        <div
                            key={experience.role}
                            className="experience-reveal relative grid gap-8 md:grid-cols-[220px_1fr] md:gap-16"
                        >
                            {/* Period */}
                            <div className="relative flex items-start gap-5 md:pl-14">
                                <div className="absolute left-0 top-1 hidden h-10 w-10 items-center justify-center rounded-full border border-[#36a99a]/40 bg-[#14171A] text-[#36a99a] shadow-[0_0_25px_rgba(54,169,154,0.15)] md:flex">
                                    <FaBriefcase />
                                </div>

                                <div className="pt-2">
                                    <span className="text-sm font-medium text-[#36a99a]">
                                        {experience.period}
                                    </span>

                                    <p className="mt-2 text-xs text-gray-500">
                                        {experience.type}
                                    </p>
                                </div>
                            </div>

                            {/* Experience card */}
                            <div className="group relative overflow-hidden rounded-3xl border border-white/8 bg-white/[0.035] p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-[#36a99a]/30 hover:bg-white/5.5 hover:shadow-[0_15px_50px_rgba(3,110,101,0.12)] md:p-10">

                                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#36a99a]/0 blur-[80px] transition-all duration-700 group-hover:bg-[#36a99a]/10" />

                                <div className="relative">
                                    <div className="flex flex-wrap items-start justify-between gap-4">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="h-2 w-2 animate-pulse rounded-full bg-[#36a99a]" />
                                                <span className="text-xs font-medium uppercase tracking-widest text-[#36a99a]">
                                                    Current Role
                                                </span>
                                            </div>

                                            <h3 className="mt-4 text-2xl font-semibold text-white md:text-3xl">
                                                {experience.role}
                                            </h3>

                                            <p className="mt-2 text-sm text-gray-400">
                                                {experience.company}
                                            </p>
                                        </div>

                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#36a99a]/20 bg-[#036e65]/20 text-[#36a99a] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                                            <FaLaptopCode className="text-xl" />
                                        </div>
                                    </div>

                                    <p className="mt-7 max-w-3xl text-sm leading-8 text-gray-400 md:text-base">
                                        {experience.description}
                                    </p>

                                    {/* Responsibilities */}
                                    <div className="mt-9">
                                        <h4 className="text-sm font-semibold text-white">
                                            What I do
                                        </h4>

                                        <ul className="mt-5 space-y-4">
                                            {experience.responsibilities.map(
                                                (item) => (
                                                    <li
                                                        key={item}
                                                        className="flex items-start gap-3 text-sm leading-7 text-gray-400"
                                                    >
                                                        <FaCircleCheck className="mt-1 shrink-0 text-[#36a99a]" />
                                                        <span>{item}</span>
                                                    </li>
                                                )
                                            )}
                                        </ul>
                                    </div>

                                    {/* Technologies */}
                                    <div className="mt-9 border-t border-white/8 pt-7">
                                        <h4 className="text-sm font-semibold text-white">
                                            Technologies & tools
                                        </h4>

                                        <div className="mt-5 flex flex-wrap gap-2">
                                            {experience.technologies.map(
                                                (tech) => (
                                                    <span
                                                        key={tech}
                                                        className="rounded-full border border-white/8 bg-white/[0.035] px-3 py-1.5 text-xs text-gray-400 transition-all duration-300 hover:border-[#36a99a]/40 hover:bg-[#036e65]/20 hover:text-[#36a99a]"
                                                    >
                                                        {tech}
                                                    </span>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>


                {/* Highlights */}
                <div className="mt-24">
                    <div className="experience-highlights-reveal mb-10">
                        <p className="text-sm font-medium tracking-[0.2em] text-[#36a99a]">
                            HOW I WORK
                        </p>

                        <h3 className="mt-4 text-2xl font-semibold text-white md:text-3xl">
                            More than a job title.
                        </h3>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        {highlights.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="experience-highlight-card group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.035] p-7 opacity-100 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#36a99a]/30 hover:bg-white/5.5"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#36a99a]/20 bg-[#036e65]/20 text-[#36a99a] transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                                        <Icon className="text-xl" />
                                    </div>

                                    <h4 className="mt-6 text-lg font-semibold text-white">
                                        {item.title}
                                    </h4>

                                    <p className="mt-3 text-sm leading-7 text-gray-400">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom statement */}
                <div className="experience-reveal mt-20 border-t border-white/10 pt-10">
                    <p className="text-center text-lg font-medium text-gray-400 md:text-2xl">
                        I don't avoid difficult problems.
                        <span className="text-[#36a99a]">
                            {" "}I get excited about solving them.
                        </span>
                    </p>
                </div>
            </div>
        </section>
    );
}
