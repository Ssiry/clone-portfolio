
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = [
    {
        number: "01",
        title: "MedMarket",
        category: "Full Stack · Mobile · IoT",
        description:
            "A healthcare platform connecting medical devices with digital experiences. Monitor vital signs, sync readings to the cloud, and receive alerts for abnormal measurements.",
        technologies: [
            "React Native",
            "Expo",
            "Node.js",
            "Express",
            "PostgreSQL",
            "Prisma",
        ],
        featured: true,
        visual: "healthcare",
    },
    {
        number: "02",
        title: "Wasal.com",
        category: "Native iOS Development",
        description:
            "A native iOS delivery application connecting users with pharmacies, restaurants, and local markets through a seamless ordering experience.",
        technologies: [
            "Swift",
            "iOS",
            "REST APIs",
            "GPS",
            "Push Notifications",
        ],
        visual: "delivery",
    },
    {
        number: "03",
        title: "uCare",
        category: "Full Stack · AI Integration",
        description:
            "A mental wellness platform combining web and mobile experiences with AI-powered recommendations, mood tracking, and employee insights.",
        technologies: [
            "React",
            "React Native",
            "Node.js",
            "AI Integration",
            "REST APIs",
        ],
        visual: "wellness",
    },
    {
        number: "04",
        title: "The Flowin",
        category: "Frontend Development",
        description:
            "A modern corporate website focused on responsive design, reusable components, and immersive 3D experiences.",
        technologies: [
            "React",
            "JavaScript",
            "Responsive UI",
            "Spline 3D",
        ],
        visual: "corporate",
        link: "https://flowin.com",
    },
    {
        number: "05",
        title: "Kendaka",
        category: "Frontend · Dashboard",
        description:
            "An e-commerce administration dashboard for managing products, orders, users, and business data through interactive visualizations.",
        technologies: [
            "React",
            "JavaScript",
            "Syncfusion",
            "Dashboard UI",
        ],
        visual: "dashboard",
    },
];

const visualContent: Record<
    string,
    { label: string; detail: string; icon: string }
> = {
    healthcare: {
        label: "HEALTH MONITORING",
        detail: "Live device connection",
        icon: "✚",
    },
    delivery: {
        label: "DELIVERY EXPERIENCE",
        detail: "Order tracking",
        icon: "⌁",
    },
    wellness: {
        label: "WELLNESS PLATFORM",
        detail: "Personal insights",
        icon: "✳",
    },
    corporate: {
        label: "DIGITAL EXPERIENCE",
        detail: "Creative solutions",
        icon: "◈",
    },
    dashboard: {
        label: "ADMIN DASHBOARD",
        detail: "Business overview",
        icon: "▥",
    },
};

function ProjectVisual({ type }: { type: string }) {
    const content = visualContent[type];

    return (
        <div className="project-visual relative flex h-52 items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-[#101b19] md:h-60">
            {/* Background glow */}
            <div className="absolute -left-12 -top-16 h-48 w-48 rounded-full bg-[#036e65]/30 blur-[75px]" />

            <div className="absolute -bottom-20 -right-10 h-48 w-48 rounded-full bg-[#36a99a]/10 blur-[75px]" />

            {/* Decorative grid */}
            <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                }}
            />

            {/* Abstract project preview */}
            <div className="relative z-10 w-[78%] max-w-sm rounded-xl border border-white/12 bg-[#111b19]/90 p-4 shadow-2xl backdrop-blur-xl transition-transform duration-500 group-hover:scale-[1.04]">
                <div className="mb-5 flex items-center justify-between">
                    <div className="flex gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#36a99a]/80" />
                        <span className="h-2 w-2 rounded-full bg-white/20" />
                        <span className="h-2 w-2 rounded-full bg-white/20" />
                    </div>

                    <span className="text-[9px] tracking-[0.2em] text-gray-500">
                        {content.label}
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#36a99a]/20 bg-[#36a99a]/10 text-xl text-[#65d6c5]">
                        {content.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="mb-2 h-2 w-24 rounded-full bg-white/20" />
                        <div className="h-1.5 w-16 rounded-full bg-white/10" />
                    </div>

                    <div className="h-7 w-7 rounded-full border border-[#36a99a]/30 bg-[#36a99a]/10" />
                </div>

                <div className="mt-5 flex items-end gap-2">
                    <div className="h-8 flex-1 rounded-md bg-[#36a99a]/10" />
                    <div className="h-12 flex-1 rounded-md bg-[#36a99a]/20" />
                    <div className="h-9 flex-1 rounded-md bg-[#36a99a]/10" />
                    <div className="h-14 flex-1 rounded-md bg-[#36a99a]/30" />
                </div>

                <p className="mt-4 text-[10px] tracking-wide text-gray-500">
                    {content.detail}
                </p>
            </div>

            <span className="absolute bottom-4 right-5 text-[10px] tracking-[0.2em] text-[#36a99a]/50">
                PROJECT PREVIEW
            </span>
        </div>
    );
}

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const intro = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                },
            });

            intro
                .from(".projects-label", {
                    y: 20,
                    opacity: 0,
                    duration: 0.6,
                    ease: "power3.out",
                })
                .from(
                    ".projects-heading",
                    {
                        y: 35,
                        opacity: 0,
                        duration: 0.8,
                        ease: "power3.out",
                    },
                    "-=0.3"
                )
                .from(
                    ".projects-description",
                    {
                        y: 20,
                        opacity: 0,
                        duration: 0.7,
                        ease: "power3.out",
                    },
                    "-=0.4"
                );

            // Project cards reveal
            gsap.from(".project-card", {
                y: 55,
                opacity: 0,
                scale: 0.97,
                duration: 0.85,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".projects-grid",
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                },
            });

            // Floating ambient background
            gsap.to(".projects-orb", {
                x: 25,
                y: -30,
                duration: 6,
                repeat: -1,
                yoyo: true,
                stagger: 1,
                ease: "sine.inOut",
            });

            // Project card hover animations
            const cards = gsap.utils.toArray<HTMLElement>(".project-card");

            cards.forEach((card) => {
                const onEnter = () => {
                    gsap.to(card, {
                        y: -8,
                        duration: 0.35,
                        ease: "power3.out",
                    });

                    gsap.to(card.querySelector(".project-number"), {
                        color: "#65d6c5",
                        duration: 0.3,
                    });
                };

                const onLeave = () => {
                    gsap.to(card, {
                        y: 0,
                        duration: 0.35,
                        ease: "power3.out",
                    });

                    gsap.to(card.querySelector(".project-number"), {
                        color: "#36a99a",
                        duration: 0.3,
                    });
                };

                card.addEventListener("mouseenter", onEnter);
                card.addEventListener("mouseleave", onLeave);

                return () => {
                    card.removeEventListener("mouseenter", onEnter);
                    card.removeEventListener("mouseleave", onLeave);
                };
            });
        },
        { scope: sectionRef }
    );

    const handleMouseMove = (
        event: React.MouseEvent<HTMLElement>
    ) => {
        if (!glowRef.current || !sectionRef.current) return;

        const rect = sectionRef.current.getBoundingClientRect();

        gsap.to(glowRef.current, {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
            duration: 0.7,
            ease: "power3.out",
            overwrite: "auto",
        });
    };

    return (
        <section
            ref={sectionRef}
            id="projects"
            onMouseMove={handleMouseMove}
            className="relative isolate overflow-hidden px-6 py-24"
        >
            {/* Ambient background */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="projects-orb absolute -left-40 top-20 h-105 w-105 rounded-full bg-[#036e65]/20 blur-[140px]" />

                <div className="projects-orb absolute -right-40 top-[35%] h-100 w-100 rounded-full bg-[#36a99a]/10 blur-[150px]" />

                <div className="projects-orb absolute bottom-0 left-[35%] h-75 w-75 rounded-full bg-[#036e65]/10 blur-[120px]" />

                {/* Mouse-follow glow */}
                <div
                    ref={glowRef}
                    className="absolute left-0 top-0 h-87.5 w-87.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#36a99a]/[0.07] blur-[100px]"
                />

                {/* Subtle grid */}
                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
            </div>

            <div className="relative mx-auto max-w-7xl">
                {/* Heading */}
                <div className="mb-16 max-w-3xl">
                    <p className="projects-label text-sm uppercase tracking-widest text-[#36a99a]">
                        03 / Selected Projects
                    </p>

                    <h2 className="projects-heading mt-5 text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
                        Turning ideas into
                        <span className="block text-[#36a99a]">
                            real solutions.
                        </span>
                    </h2>

                    <p className="projects-description mt-5 max-w-2xl leading-8 text-gray-400">
                        Every project is an opportunity to solve a different
                        problem, explore new technologies, and build something
                        meaningful.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="projects-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <article
                            key={project.number}
                            className={`project-card group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.035] p-4 shadow-[0_8px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-colors duration-500 hover:border-[#36a99a]/40 hover:bg-white/5.5 ${project.featured ? "md:col-span-2" : ""
                                }`}
                        >
                            {/* Card glow */}
                            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#36a99a]/10 blur-[75px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                            <div className="relative z-10">
                                <ProjectVisual type={project.visual} />

                                <div className="px-2 pb-3 pt-6">
                                    <div className="mb-4 flex items-center justify-between gap-3">
                                        <span className="project-number text-xs tracking-widest text-[#36a99a]">
                                            {project.number}
                                        </span>

                                        <span className="text-right text-[10px] uppercase tracking-wider text-gray-500">
                                            {project.category}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-semibold text-white transition-colors duration-300 group-hover:text-[#65d6c5]">
                                        {project.title}
                                    </h3>

                                    <p className="mt-3 min-h-20 text-sm leading-7 text-gray-400">
                                        {project.description}
                                    </p>

                                    <div className="my-5 h-px bg-linear-to-r from-[#36a99a]/30 via-white/8 to-transparent" />

                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((technology) => (
                                            <span
                                                key={technology}
                                                className="rounded-md border border-white/8 bg-white/[0.035] px-3 py-2 text-[11px] text-gray-400 transition-colors duration-300 group-hover:border-[#36a99a]/20"
                                            >
                                                {technology}
                                            </span>
                                        ))}
                                    </div>

                                    {/* {project.link && (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#36a99a] transition-all duration-300 hover:gap-4 hover:text-[#65d6c5]"
                                        >
                                            Visit website
                                            <span aria-hidden="true">↗</span>
                                        </a>
                                    )} */}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
