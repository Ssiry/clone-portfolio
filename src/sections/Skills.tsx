
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const skillCategories = [
    {
        number: "01",
        title: "Frontend Development",
        description: "Crafting responsive and interactive digital experiences.",
        icon: "◈",
        skills: [
            "React.js",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "Redux Toolkit",
            "Tailwind CSS",
            "Context API",
            "Axios",
        ],
    },
    {
        number: "02",
        title: "Backend Development",
        description: "Building APIs, business logic, and scalable server-side systems.",
        icon: "⌘",
        skills: [
            "Node.js",
            "Express.js",
            "REST APIs",
            "GraphQL",
            "Apollo",
            "JWT",
            "OAuth2",
            "RBAC",
            "Prisma",
        ],
    },
    {
        number: "03",
        title: "Mobile Development",
        description: "Developing cross-platform and native mobile applications.",
        icon: "▣",
        skills: [
            "React Native",
            "Expo",
            "Expo Router",
            "Swift",
            "Firebase",
            "Push Notifications",
            "GPS Integration",
        ],
    },
    {
        number: "04",
        title: "Databases",
        description: "Designing structured data and efficient database solutions.",
        icon: "▤",
        skills: [
            "PostgreSQL",
            "MongoDB",
            "MySQL",
            "Prisma",
            "Database Modeling",
        ],
    },
    {
        number: "05",
        title: "DevOps & Tools",
        description: "Streamlining development, deployment, and collaboration.",
        icon: "⚙",
        skills: [
            "Docker",
            "AWS",
            "Git",
            "GitHub Actions",
            "GitLab CI/CD",
            "Postman",
            "Vercel",
        ],
    },
];

export default function Skills() {
    const sectionRef = useRef<HTMLElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const cards = gsap.utils.toArray<HTMLElement>(".skill-card");

            const intro = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                },
            });

            intro
                .from(".skills-label", {
                    y: 20,
                    opacity: 0,
                    duration: 0.6,
                    ease: "power3.out",
                })
                .from(
                    ".skills-heading",
                    {
                        y: 35,
                        opacity: 0,
                        duration: 0.8,
                        ease: "power3.out",
                    },
                    "-=0.3"
                )
                .from(
                    ".skills-description",
                    {
                        y: 20,
                        opacity: 0,
                        duration: 0.7,
                        ease: "power3.out",
                    },
                    "-=0.4"
                )
                .from(
                    cards,
                    {
                        y: 45,
                        opacity: 0,
                        scale: 0.97,
                        duration: 0.8,
                        stagger: 0.12,
                        ease: "power3.out",
                    },
                    "-=0.2"
                );

            // Subtle floating ambient background
            gsap.to(".ambient-orb", {
                y: -35,
                x: 20,
                duration: 5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: 1.2,
            });

            // Card hover animation
            cards.forEach((card) => {
                const onEnter = () => {
                    gsap.to(card, {
                        y: -8,
                        duration: 0.35,
                        ease: "power3.out",
                    });

                    gsap.to(card.querySelector(".card-icon"), {
                        scale: 1.2,
                        rotate: 8,
                        duration: 0.4,
                        ease: "back.out(2)",
                    });

                    gsap.to(card.querySelector(".card-number"), {
                        color: "#65d6c5",
                        duration: 0.3,
                    });
                };

                const onLeave = () => {
                    gsap.to(card, {
                        y: 0,
                        duration: 0.4,
                        ease: "power3.out",
                    });

                    gsap.to(card.querySelector(".card-icon"), {
                        scale: 1,
                        rotate: 0,
                        duration: 0.3,
                    });

                    gsap.to(card.querySelector(".card-number"), {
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

    const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
        if (!glowRef.current) return;

        const rect = sectionRef.current?.getBoundingClientRect();
        if (!rect) return;

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        gsap.to(glowRef.current, {
            x,
            y,
            duration: 0.6,
            ease: "power3.out",
        });
    };

    return (
        <section
            ref={sectionRef}
            id="skills"
            onMouseMove={handleMouseMove}
            className="relative isolate min-h-screen overflow-hidden px-6 py-24"
        >
            {/* Background */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="ambient-orb absolute -left-40 top-20 h-105 w-105 rounded-full bg-[#036e65]/20 blur-[140px]" />

                <div className="ambient-orb absolute -right-40 top-[35%] h-100 w-100 rounded-full bg-[#36a99a]/10 blur-[150px]" />

                <div className="ambient-orb absolute bottom-0 left-[35%] h-75 w-75 rounded-full bg-[#036e65]/10 blur-[120px]" />

                {/* Mouse-follow glow */}
                <div
                    ref={glowRef}
                    className="absolute left-0 top-0 h-87.5 w-87.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#36a99a]/8 blur-[100px]"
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
                    <p className="skills-label text-sm uppercase tracking-widest text-[#36a99a]">
                        02 / Skills
                    </p>

                    <h2 className="skills-heading mt-5 text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
                        More than just writing code.
                    </h2>

                    <p className="skills-description mt-5 max-w-2xl leading-8 text-gray-400">
                        I approach development by understanding the complete
                        product, its architecture, its users, and the problems
                        it needs to solve.
                    </p>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {skillCategories.map((category) => (
                        <article
                            key={category.number}
                            className="skill-card group relative overflow-hidden rounded-2xl border border-white/9 bg-white/[0.035] p-6 shadow-[0_8px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-colors duration-500 hover:border-[#36a99a]/40 hover:bg-white/5.5"
                        >
                            {/* Card glow */}
                            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#36a99a]/10 blur-[70px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                            {/* Top border glow */}
                            <div className="absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-[#36a99a]/0 to-transparent transition-all duration-500 group-hover:via-[#36a99a]/80" />

                            <div className="relative z-10">
                                <div className="mb-9 flex items-center justify-between">
                                    <span className="card-number text-sm tracking-widest text-[#36a99a]">
                                        {category.number}
                                    </span>

                                    <span className="card-icon flex h-11 w-11 items-center justify-center rounded-xl border border-[#36a99a]/20 bg-[#36a99a]/8 text-xl text-[#36a99a]">
                                        {category.icon}
                                    </span>
                                </div>

                                <h3 className="text-xl font-medium text-white transition-colors duration-300 group-hover:text-[#65d6c5]">
                                    {category.title}
                                </h3>

                                <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                                    {category.description}
                                </p>

                                <div className="my-6 h-px bg-linear-to-r from-[#36a99a]/30 via-white/8 to-transparent" />

                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-md border border-white/8 bg-white/[0.035] px-3 py-2 text-xs text-gray-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#36a99a]/40 hover:bg-[#36a99a]/10 hover:text-[#65d6c5]"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Closing statement */}
                <div className="mt-14 overflow-hidden rounded-2xl border border-[#36a99a]/20 bg-white2.5 p-7 shadow-xl backdrop-blur-xl md:p-9">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="text-lg font-medium text-white">
                                Different technologies. One goal.
                            </p>

                            <p className="mt-2 text-sm leading-7 text-gray-400">
                                Choosing the right tools to build meaningful solutions,
                                not just writing code for the sake of it.
                            </p>
                        </div>

                        <span className="hidden text-4xl text-[#36a99a]/40 md:block">
                            ↗
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
