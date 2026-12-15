
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const nodes = [
    { x: 180, y: 65, label: "React", main: true },
    { x: 85, y: 155, label: "Frontend" },
    { x: 275, y: 155, label: "Backend" },
    { x: 180, y: 250, label: "Database" },
    { x: 45, y: 300, label: "Mobile" },
    { x: 315, y: 300, label: "Cloud" },
];

const connections = [
    [180, 65, 85, 155],
    [180, 65, 275, 155],
    [85, 155, 180, 250],
    [275, 155, 180, 250],
    [180, 250, 45, 300],
    [180, 250, 315, 300],
    [85, 155, 45, 300],
    [275, 155, 315, 300],
];

const nodeAnimations = [
    { label: "React", x: 2, y: -7, duration: 2.8 },
    { label: "Frontend", x: -5, y: 5, duration: 3.4 },
    { label: "Backend", x: 4, y: -6, duration: 3.1 },
    { label: "Database", x: -3, y: 4, duration: 3.7 },
    { label: "Mobile", x: 4, y: -5, duration: 3.2 },
    { label: "Cloud", x: -4, y: 6, duration: 3.5 },
];

function NetworkVisual() {
    const visualRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const visual = visualRef.current;
            const card = cardRef.current;

            if (!visual || !card) return;

            // Cursor interaction
            const moveX = gsap.quickTo(card, "rotationY", {
                duration: 0.5,
                ease: "power3.out",
            });

            const moveY = gsap.quickTo(card, "rotationX", {
                duration: 0.5,
                ease: "power3.out",
            });

            const translateX = gsap.quickTo(card, "x", {
                duration: 0.5,
                ease: "power3.out",
            });

            const translateY = gsap.quickTo(card, "y", {
                duration: 0.5,
                ease: "power3.out",
            });

            const handleMouseMove = (event: PointerEvent) => {
                if (event.pointerType === "touch") return;

                const rect = visual.getBoundingClientRect();

                const x = (event.clientX - rect.left) / rect.width;
                const y = (event.clientY - rect.top) / rect.height;

                moveX((x - 0.5) * 16);
                moveY((0.5 - y) * 16);

                translateX((x - 0.5) * 12);
                translateY((y - 0.5) * 12);
            };

            const handleMouseLeave = () => {
                moveX(0);
                moveY(0);
                translateX(0);
                translateY(0);
            };

            visual.addEventListener("pointermove", handleMouseMove);
            visual.addEventListener("pointerleave", handleMouseLeave);

            // Different movement for each technology node
            nodeAnimations.forEach((node) => {
                gsap.to(`.node-${node.label.toLowerCase()}`, {
                    x: node.x,
                    y: node.y,
                    duration: node.duration,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            });

            // Central React node pulse
            gsap.to(".node-react .node-circle", {
                scale: 1.15,
                transformOrigin: "center",
                duration: 1.6,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            // Connection glow
            gsap.to(".network-line", {
                strokeOpacity: 0.7,
                duration: 2,
                stagger: {
                    each: 0.15,
                    from: "random",
                },
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            return () => {
                visual.removeEventListener("pointermove", handleMouseMove);
                visual.removeEventListener("pointerleave", handleMouseLeave);
            };
        },
        { scope: visualRef }
    );

    return (
        <div
            ref={visualRef}
            className="relative mx-auto aspect-square w-full max-w-105"
            style={{ perspective: "1000px" }}
        >
            <div
                ref={cardRef}
                className="absolute inset-0"
                style={{
                    transformStyle: "preserve-3d",
                    willChange: "transform",
                }}
            >
                {/* Decorative rings */}
                <div className="absolute inset-8 rounded-full border border-[#36a99a]/10" />
                <div className="absolute inset-16 rounded-full border border-[#36a99a]/15" />

                {/* Network graph */}
                <svg
                    viewBox="0 0 360 360"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                    role="img"
                    aria-label="Technology network connecting frontend, backend, database, mobile and cloud"
                >
                    {/* Connections */}
                    {connections.map(([x1, y1, x2, y2], index) => (
                        <line
                            key={index}
                            className="network-line"
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="#f8f7f2"
                            strokeOpacity=".35"
                            strokeWidth="1.2"
                        />
                    ))}

                    {/* Nodes */}
                    {nodes.map((node) => (
                        <g
                            key={node.label}
                            className={`node-${node.label.toLowerCase()}`}
                        >
                            <circle
                                className="node-circle"
                                cx={node.x}
                                cy={node.y}
                                r={node.main ? 25 : 18}
                                fill={node.main ? "#036e65" : "#202c2e"}
                                stroke="#f8f7f2"
                                strokeOpacity=".8"
                                strokeWidth="1.5"
                            />

                            <circle
                                cx={node.x}
                                cy={node.y}
                                r="4"
                                fill="#f8f7f2"
                            />

                            <text
                                x={node.x}
                                y={node.y + (node.main ? 43 : 34)}
                                fill="#aeb9b8"
                                fontSize="10"
                                textAnchor="middle"
                            >
                                {node.label}
                            </text>
                        </g>
                    ))}
                </svg>

                {/* Development mindset */}
                <div
                    className="absolute bottom-0 right-0 rounded-xl border border-[#f8f7f2]/40 bg-[#1b2527] px-4 py-3 shadow-xl"
                    style={{ transform: "translateZ(25px)" }}
                >
                    <span className="text-xs text-gray-400">
                        Development mindset
                    </span>

                    <p className="mt-1 text-sm font-medium text-[#36a99a]">
                        End-to-end thinking
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function About() {
    const sectionRef = useRef<HTMLElement>(null);
    const cursorGlowRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const section = sectionRef.current;
            const cursorGlow = cursorGlowRef.current;
            let cleanupPointerListeners: (() => void) | undefined;

            // Cursor-following ambient glow, matching the Projects section.
            if (section && cursorGlow) {
                gsap.set(cursorGlow, { xPercent: -50, yPercent: -50 });

                const moveGlowX = gsap.quickTo(cursorGlow, "x", {
                    duration: 0.65,
                    ease: "power3.out",
                });
                const moveGlowY = gsap.quickTo(cursorGlow, "y", {
                    duration: 0.65,
                    ease: "power3.out",
                });

                const handlePointerMove = (event: PointerEvent) => {
                    if (event.pointerType === "touch") return;
                    const rect = section.getBoundingClientRect();
                    moveGlowX(event.clientX - rect.left);
                    moveGlowY(event.clientY - rect.top);
                    gsap.to(cursorGlow, {
                        opacity: 1,
                        duration: 0.35,
                        overwrite: "auto",
                    });
                };

                const handlePointerLeave = () => {
                    gsap.to(cursorGlow, {
                        opacity: 0,
                        duration: 0.45,
                        ease: "power2.out",
                    });
                };

                section.addEventListener("pointermove", handlePointerMove);
                section.addEventListener("pointerleave", handlePointerLeave);

                // Slowly animate the ambient background orbs.
                gsap.to(".about-orb", {
                    y: (index: number) => (index % 2 === 0 ? -24 : 24),
                    x: (index: number) => (index % 2 === 0 ? 16 : -16),
                    duration: 7,
                    stagger: 1.2,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });

                // Keep event listeners scoped to this component lifecycle.
                cleanupPointerListeners = () => {
                    section.removeEventListener("pointermove", handlePointerMove);
                    section.removeEventListener("pointerleave", handlePointerLeave);
                };
            }

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                },
            });

            // Visual entrance
            tl.from(".about-visual", {
                opacity: 0,
                x: -60,
                scale: 0.92,
                duration: 1,
                ease: "power3.out",
            })

                // Label
                .from(
                    ".about-label",
                    {
                        opacity: 0,
                        y: 20,
                        duration: 0.6,
                        ease: "power2.out",
                    },
                    "-=0.6"
                )

                // Heading
                .from(
                    ".about-heading",
                    {
                        opacity: 0,
                        y: 40,
                        duration: 0.8,
                        ease: "power3.out",
                    },
                    "-=0.3"
                )

                // Description
                .from(
                    ".about-description",
                    {
                        opacity: 0,
                        y: 25,
                        duration: 0.7,
                        stagger: 0.2,
                        ease: "power2.out",
                    },
                    "-=0.4"
                )

                // Highlight
                .from(
                    ".about-highlight",
                    {
                        opacity: 0,
                        x: 30,
                        duration: 0.7,
                        ease: "power3.out",
                    },
                    "-=0.2"
                );

            // Floating visual
            gsap.to(".about-visual", {
                y: -10,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });

            return () => cleanupPointerListeners?.();
        },
        { scope: sectionRef }
    );

    return (
        <section
            ref={sectionRef}
            id="about"
            className="relative isolate overflow-hidden bg-[#14171A] px-6 py-24 md:py-32"
        >
            {/* Ambient background: soft teal orbs, subtle grid and cursor glow */}
            <div
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                aria-hidden="true"
            >
                <div className="about-orb absolute -left-40 -top-32 h-112 w-md rounded-full bg-[#036e65]/20 blur-[120px]" />
                <div className="about-orb absolute -right-40 top-[15%] h-104 w-104 rounded-full bg-[#36a99a]/10 blur-[120px]" />
                <div className="about-orb absolute -bottom-48 left-[35%] h-96 w-[24rem] rounded-full bg-[#036e65]/15 blur-[120px]" />

                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage: `linear-gradient(rgba(54,169,154,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(54,169,154,0.55) 1px, transparent 1px)`,
                        backgroundSize: "48px 48px",
                    }}
                />

                <div
                    ref={cursorGlowRef}
                    className="absolute left-0 top-0 h-104 w-104 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#36a99a]/9 opacity-0 blur-[100px]"
                />
            </div>

            <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-20">

                {/* Network Visual */}
                <div className="about-visual relative order-2 md:order-1">
                    <NetworkVisual />
                </div>

                {/* About Content */}
                <div className="order-1 md:order-2">
                    <span className="about-label text-sm font-medium tracking-[0.25em] text-[#36a99a]">
                        01 / ABOUT ME
                    </span>

                    <h2 className="about-heading mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                        I love challenges.
                        <span className="mt-2 block text-[#36a99a]">
                            I build solutions.
                        </span>
                    </h2>

                    <p className="about-description mt-7 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
                        I'm a Full Stack & Mobile Developer who loves
                        challenges and solving complex problems. I enjoy
                        exploring new technologies and turning ideas into
                        practical digital solutions.
                    </p>

                    <p className="about-description mt-4 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
                        For me, development is about more than writing code.
                        It's about thinking creatively, finding solutions,
                        and constantly pushing my limits.
                    </p>

                    {/* Signature statement */}
                    <div className="about-highlight mt-8 border-l-2 border-[#36a99a] py-1 pl-5">
                        <p className="text-base font-medium leading-7 text-white md:text-lg">
                            I don't avoid difficult problems.
                            <span className="block text-[#36a99a]">
                                I get excited about solving them.
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
