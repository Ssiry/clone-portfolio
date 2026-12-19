
import { useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import {
    FaLightbulb,
    FaMagnifyingGlass,
    FaDiagramProject,
    FaCode,
    FaFlask,
    FaRocket,
    FaArrowRight,
    FaCheck,
} from "react-icons/fa6";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
    {
        number: "01",
        title: "Understand",
        subtitle: "Start with the problem",
        description:
            "Every great solution starts with understanding the challenge. I explore the requirements, identify the real problem, and understand the people who will use the product.",
        details: [
            "Understand the project goals",
            "Identify user needs",
            "Define the actual problem",
        ],
        icon: FaMagnifyingGlass,
    },
    {
        number: "02",
        title: "Plan",
        subtitle: "Think before building",
        description:
            "I turn ideas into a clear technical direction, choosing the right technologies, defining the architecture, and breaking complex requirements into manageable tasks.",
        details: [
            "Choose the right technology",
            "Design application architecture",
            "Break down development tasks",
        ],
        icon: FaDiagramProject,
    },
    {
        number: "03",
        title: "Design",
        subtitle: "Shape the experience",
        description:
            "I think about how the product should feel and work. I focus on intuitive interfaces, responsive layouts, and a consistent experience across devices.",
        details: [
            "Structure the user experience",
            "Create responsive interfaces",
            "Consider usability and accessibility",
        ],
        icon: FaLightbulb,
    },
    {
        number: "04",
        title: "Develop",
        subtitle: "Turn ideas into reality",
        description:
            "This is where everything comes together. I build the frontend, backend, and mobile functionality with maintainable code and reliable integrations.",
        details: [
            "Build frontend and backend",
            "Integrate APIs and databases",
            "Write reusable, maintainable code",
        ],
        icon: FaCode,
    },
    {
        number: "05",
        title: "Test & Refine",
        subtitle: "Make it reliable",
        description:
            "I test the product, find edge cases, fix issues, and improve performance. The goal is not just to make something work, but to make it work well.",
        details: [
            "Test functionality and edge cases",
            "Fix bugs and improve performance",
            "Refine the user experience",
        ],
        icon: FaFlask,
    },
    {
        number: "06",
        title: "Deliver",
        subtitle: "Launch and keep improving",
        description:
            "Once the product is ready, I prepare it for delivery and deployment. I believe great software continues evolving through feedback and iteration.",
        details: [
            "Prepare deployment",
            "Deliver the finished product",
            "Improve through feedback",
        ],
        icon: FaRocket,
    },
];

export default function Process() {
    const sectionRef = useRef<HTMLElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    const [activeStep, setActiveStep] = useState(0);

    useGSAP(
        () => {
            // Run the animations only on desktop (1024px and wider).
            // GSAP automatically activates/deactivates this when the viewport changes.
            const media = gsap.matchMedia();

            media.add("(min-width: 1024px)", () => {
                const section = sectionRef.current;

                if (!section) return;

                // Cursor glow
                if (glowRef.current) {
                    gsap.set(glowRef.current, {
                        xPercent: -50,
                        yPercent: -50,
                        opacity: 0,
                    });
                }

                // Section reveal
                gsap.fromTo(
                    ".process-reveal",
                    {
                        opacity: 0,
                        y: 30,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.12,
                        ease: "power3.out",
                        clearProps: "all",
                        scrollTrigger: {
                            trigger: section,
                            start: "top 85%",
                            toggleActions: "play none none reverse",
                        },
                    }
                );

                // Process steps reveal
                gsap.fromTo(
                    ".process-step",
                    {
                        opacity: 0,
                        y: 25,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.7,
                        stagger: 0.1,
                        ease: "power3.out",
                        clearProps: "all",
                        scrollTrigger: {
                            trigger: ".process-steps",
                            start: "top 90%",
                            toggleActions: "play none none reverse",
                        },
                    }
                );

                // Ambient orbs
                gsap.to(".process-orb", {
                    y: -25,
                    scale: 1.1,
                    duration: 4,
                    stagger: 1,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            });

            return () => media.revert();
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
            ease: "power2.out",
        });
    };

    return (
        <section
            ref={sectionRef}
            id="process"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative isolate overflow-hidden px-5 py-16 sm:px-6 sm:py-20 md:py-32"
        >
            {/* Background */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

                {/* Ambient orbs */}
                <div className="process-orb absolute -left-32 top-20 h-87.5 w-87.5 rounded-full bg-[#036e65]/20 blur-[110px]" />

                <div className="process-orb absolute -right-32 top-1/3 h-100 w-100 rounded-full bg-[#36a99a]/10 blur-[120px]" />

                <div className="process-orb absolute bottom-0 left-1/3 h-75 w-75 rounded-full bg-[#036e65]/10 blur-[100px]" />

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

                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">

                    <p className="process-reveal text-xs font-medium tracking-[0.25em] text-[#36a99a] sm:text-sm">
                        05 / MY PROCESS
                    </p>

                    <h2 className="process-reveal mt-5 text-3xl font-semibold tracking-tight text-white sm:mt-6 sm:text-5xl md:text-6xl">
                        From challenge
                        <span className="block text-[#36a99a]">
                            to solution.
                        </span>
                    </h2>

                    <p className="process-reveal mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
                        I believe great development is more than writing
                        code. It's a thoughtful process of understanding,
                        planning, building, and continuously improving.
                    </p>
                </div>

                {/* Progress content: desktop and larger screens only */}
                <div className="">
                    {/* Process steps */}
                    <div className="hidden lg:block process-steps relative mt-12 sm:mt-16 lg:mt-20">

                        {/* Desktop progress line */}
                        <div className="absolute left-0 right-0 top-8 hidden h-px bg-white/10 lg:block">
                            <div
                                className="h-full bg-linear-to-r from-[#036e65] via-[#36a99a] to-[#036e65] transition-all duration-700"
                                style={{
                                    width: `${((activeStep + 1) / steps.length) * 100}%`,
                                }}
                            />
                        </div>

                        {/* Steps grid */}
                        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-6 lg:grid-cols-6 lg:gap-5">

                            {steps.map((step, index) => {
                                const Icon = step.icon;
                                const isActive = activeStep === index;
                                const isCompleted = activeStep > index;

                                return (
                                    <button
                                        type="button"
                                        key={step.number}
                                        onClick={() => setActiveStep(index)}
                                        aria-pressed={isActive}
                                        className={`process-step group relative text-left outline-none transition-all duration-500 ${isActive ? "lg:-translate-y-2" : ""
                                            }`}
                                    >
                                        {/* Step icon */}
                                        <div
                                            className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border backdrop-blur-xl transition-all duration-500 sm:h-16 sm:w-16 lg:h-17 lg:w-17 ${isActive
                                                ? "border-[#36a99a]/60 bg-[#036e65]/30 text-[#36a99a] shadow-[0_0_35px_rgba(54,169,154,0.18)]"
                                                : isCompleted
                                                    ? "border-[#36a99a]/30 bg-[#036e65]/20 text-[#36a99a]"
                                                    : "border-white/10 bg-[#14171A] text-gray-500 group-hover:border-[#36a99a]/40 group-hover:text-[#36a99a]"
                                                }`}
                                        >
                                            {isCompleted ? (
                                                <FaCheck className="text-lg sm:text-xl" />
                                            ) : (
                                                <Icon className="text-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 sm:text-xl" />
                                            )}
                                        </div>

                                        {/* Step content */}
                                        <div className="mt-4 sm:mt-6">
                                            <span className="text-[10px] font-semibold tracking-widest text-[#36a99a] sm:text-xs">
                                                STEP {step.number}
                                            </span>

                                            <h3
                                                className={`mt-2 text-sm font-semibold transition-colors sm:text-base lg:text-lg ${isActive
                                                    ? "text-white"
                                                    : "text-gray-400 group-hover:text-white"
                                                    }`}
                                            >
                                                {step.title}
                                            </h3>
                                            {/* 
                                        <p className="mt-1 text-[11px] leading-5 text-gray-500 sm:mt-2 sm:text-xs sm:leading-6">
                                            {step.subtitle}
                                        </p> */}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Mobile progress indicator */}
                        <div className="mt-8 flex justify-center gap-2 lg:hidden">
                            {steps.map((step, index) => (
                                <button
                                    key={step.number}
                                    type="button"
                                    onClick={() => setActiveStep(index)}
                                    aria-label={`Go to step ${step.number}`}
                                    aria-pressed={activeStep === index}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${activeStep === index
                                        ? "w-8 bg-[#36a99a]"
                                        : "w-3 bg-white/20"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Active step details */}
                    <div className="process-reveal relative mt-10 overflow-hidden rounded-3xl border border-[#36a99a]/20 bg-white/[0.035] p-5 backdrop-blur-xl sm:mt-12 sm:p-8 md:p-12 lg:mt-16">

                        {/* Detail ambient glow */}
                        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#36a99a]/10 blur-[100px]" />

                        <div className="relative grid gap-8 md:grid-cols-2 md:items-center md:gap-10">

                            {/* Description */}
                            <div>

                                <span className="text-xs font-semibold tracking-[0.2em] text-[#36a99a] sm:text-sm">
                                    {steps[activeStep].number} / 06
                                </span>

                                <h3 className="mt-4 text-2xl font-semibold text-white sm:mt-5 sm:text-3xl md:text-4xl">
                                    {steps[activeStep].title}
                                </h3>

                                <p className="mt-3 text-sm font-medium text-[#36a99a]">
                                    {steps[activeStep].subtitle}
                                </p>

                                <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:mt-6 sm:leading-8 md:text-base">
                                    {steps[activeStep].description}
                                </p>

                                {/* Navigation buttons */}
                                <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">

                                    <button
                                        type="button"
                                        disabled={activeStep === 0}
                                        onClick={() =>
                                            setActiveStep((prev) => prev - 1)
                                        }
                                        className="rounded-full border border-white/10 px-5 py-2.5 text-sm text-gray-400 transition-all hover:border-[#36a99a]/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                                    >
                                        Previous
                                    </button>

                                    <button
                                        type="button"
                                        disabled={activeStep === steps.length - 1}
                                        onClick={() =>
                                            setActiveStep((prev) => prev + 1)
                                        }
                                        className="group inline-flex items-center gap-3 rounded-full bg-[#036e65] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#048477] hover:shadow-[0_0_25px_rgba(54,169,154,0.2)] disabled:cursor-not-allowed disabled:opacity-30"
                                    >
                                        Next step
                                        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                                    </button>
                                </div>
                            </div>

                            {/* Detail checklist */}
                            <div className="rounded-2xl border border-white/10 bg-black/20 p-5 sm:p-7 md:p-8">

                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500 sm:text-xs">
                                    What happens at this stage
                                </p>

                                <div className="mt-6 space-y-4 sm:mt-7 sm:space-y-5">
                                    {steps[activeStep].details.map((detail) => (
                                        <div
                                            key={detail}
                                            className="flex items-start gap-3 sm:gap-4"
                                        >
                                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#036e65]/25 text-xs text-[#36a99a]">
                                                <FaCheck />
                                            </span>

                                            <p className="text-sm leading-6 text-gray-300">
                                                {detail}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Closing statement */}
                <div className="process-reveal mt-12 text-center sm:mt-16 lg:mt-20">
                    <p className="text-base font-medium text-gray-400 sm:text-lg md:text-2xl">
                        No shortcuts. No random code.
                        <span className="mt-2 block text-[#36a99a]">
                            Just thoughtful engineering.
                        </span>
                    </p>
                </div>
            </div>
        </section>
    );
}
