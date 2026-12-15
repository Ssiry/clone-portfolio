
import { useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import {
    ArrowUpRight,
    Send,
} from "lucide-react";
import {
    FaEnvelope,
    FaGithub,
    FaLinkedinIn,
    FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const contacts = [
    {
        label: "Email",
        value: "hassan.essiry3@gmail.com",
        href: "mailto:hassan.essiry3@gmail.com",
        icon: FaEnvelope,
        description: "For opportunities and collaborations",
    },
    {
        label: "LinkedIn",
        value: "Let's connect professionally",
        href: "https://linkedin.com/in/ssiry",
        icon: FaLinkedinIn,
        description: "Connect with me",
    },
    {
        label: "GitHub",
        value: "Explore my projects",
        href: "https://github.com/Ssiry",
        icon: FaGithub,
        description: "See what I'm building",
    },
];

export default function Contact() {
    const sectionRef = useRef<HTMLElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const section = sectionRef.current;

            if (!section) return;

            // Cursor glow initial position
            if (glowRef.current) {
                gsap.set(glowRef.current, {
                    xPercent: -50,
                    yPercent: -50,
                    opacity: 0,
                });
            }

            // Scroll reveal
            const revealElements = gsap.utils.toArray<HTMLElement>(
                ".contact-reveal",
                section
            );

            gsap.fromTo(
                revealElements,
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

            // Ambient orb animation
            gsap.to(".contact-orb", {
                y: -25,
                scale: 1.12,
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
            ease: "power2.out",
        });
    };

    return (
        <section
            ref={sectionRef}
            id="contact"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative isolate overflow-hidden px-6 py-24 md:py-32"
        >
            {/* Background */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

                {/* Ambient orbs */}
                <div className="contact-orb absolute -left-32 top-20 h-87.5 w-87.5 rounded-full bg-[#036e65]/20 blur-[110px]" />

                <div className="contact-orb absolute -right-32 top-1/3 h-100 w-100 rounded-full bg-[#36a99a]/10 blur-[120px]" />

                <div className="contact-orb absolute bottom-0 left-1/3 h-75 w-75 rounded-full bg-[#036e65]/10 blur-[100px]" />

                {/* Grid texture */}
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

                {/* Section heading */}
                <div className="mx-auto max-w-3xl text-center">

                    <p className="contact-reveal text-sm font-medium tracking-[0.25em] text-[#36a99a]">
                        06 / GET IN TOUCH
                    </p>

                    <h2 className="contact-reveal mt-6 text-4xl font-semibold tracking-tight text-white md:text-6xl">
                        Have a challenge
                        <span className="block text-[#36a99a]">
                            in mind?
                        </span>
                    </h2>

                    <p className="contact-reveal mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
                        I'm always interested in new challenges,
                        creative ideas, and opportunities to build
                        something meaningful. Let's turn your idea
                        into reality.
                    </p>
                </div>

                {/* Contact cards */}
                <div className="mt-16 grid gap-5 md:grid-cols-3">

                    {contacts.map((contact) => {
                        const Icon = contact.icon;

                        return (
                            <a
                                key={contact.label}
                                href={contact.href}
                                target={
                                    contact.label === "Email"
                                        ? undefined
                                        : "_blank"
                                }
                                rel={
                                    contact.label === "Email"
                                        ? undefined
                                        : "noopener noreferrer"
                                }
                                className="contact-reveal group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.035] p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#36a99a]/40 hover:bg-white/6 hover:shadow-[0_15px_50px_rgba(3,110,101,0.12)]"
                            >
                                {/* Card glow */}
                                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#36a99a]/0 blur-[60px] transition-all duration-500 group-hover:bg-[#36a99a]/10" />

                                <div className="relative flex items-start justify-between">

                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#36a99a]/20 bg-[#036e65]/20 text-[#36a99a] transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[#036e65]/40">
                                        <Icon className="text-2xl" />
                                    </div>

                                    <FaArrowUpRightFromSquare className="text-lg text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#36a99a]" />
                                </div>

                                <div className="relative mt-8">

                                    <h3 className="text-lg font-semibold text-white">
                                        {contact.label}
                                    </h3>

                                    <p className="mt-2 wrap-break-word text-sm text-gray-400 transition-colors group-hover:text-[#36a99a]">
                                        {contact.value}
                                    </p>

                                    <p className="mt-5 text-xs tracking-wide text-gray-500">
                                        {contact.description}
                                    </p>
                                </div>
                            </a>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="contact-reveal relative mt-12 overflow-hidden rounded-3xl border border-[#36a99a]/20 bg-linear-to-br from-[#036e65]/20 via-[#172021]/80 to-[#14171A] px-8 py-12 text-center backdrop-blur-xl md:px-16 md:py-16">

                    {/* Ambient glow */}
                    <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#36a99a]/10 blur-[90px]" />

                    <div className="relative z-10">

                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#36a99a]/30 bg-[#036e65]/20 text-[#36a99a]">
                            <Send size={24} />
                        </div>

                        <h3 className="mt-6 text-2xl font-semibold text-white md:text-3xl">
                            Let's build something great.
                        </h3>

                        <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-400">
                            Have a project, an opportunity, or just
                            want to talk about technology? My inbox
                            is always open.
                        </p>

                        <a
                            href="mailto:hassan.essiry3@gmail.com"
                            className="group relative mt-8 inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#036e65] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(54,169,154,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#048477] hover:shadow-[0_0_30px_rgba(54,169,154,0.35)] active:scale-95"
                        >
                            <span className="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                            <span className="relative">
                                Say Hello
                            </span>

                            <ArrowUpRight
                                size={18}
                                className="relative transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                            />
                        </a>
                    </div>
                </div>

                {/* Footer */}
                <div className="contact-reveal mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center md:flex-row md:text-left">

                    <p className="text-sm text-gray-500">
                        Designed & built with
                        <span className="mx-1 text-[#36a99a]">♥</span>
                        by Hassan.
                    </p>

                    <a
                        href="#"
                        className="text-sm text-gray-500 transition-colors hover:text-[#36a99a]"
                    >
                        Back to top ↑
                    </a>
                </div>

            </div>
        </section>
    );
}
