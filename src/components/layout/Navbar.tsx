
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: "Experience", href: "#experience" },
    { label: "Process", href: "#process" },
    { label: 'Contact', href: '#contact' },
]



export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    const CV_FILE_ID = '1YLRtc5wlUD6LbI9crtNeDVL7f31yS1hr'
    const cvDownloadUrl = `https://drive.google.com/uc?export=download&id=${CV_FILE_ID}`

    return (
        <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#14171A]/90 backdrop-blur-lg">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                <a href="#" className="text-xl font-bold tracking-tight">
                    Hassan<span className="text-[#36a99a]">.</span>
                </a>

                <div className="hidden items-center gap-9 md:flex">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm text-gray-400  hover:pb-1 placeholder-green-100 hover:text-white"
                        >
                            <p
                                className="border-b-2 animation duration-500 border-transparent pb-1  hover:border-[#36a99a]">
                                {link.label}
                            </p>
                        </a>
                    ))}
                </div>



                <a
                    href={cvDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#36a99a]/40 bg-[#036e65] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_18px_rgba(54,169,154,0.15)] transition-all duration-300 hover:-translate-y-1 hover:border-[#36a99a] hover:bg-[#048477] hover:shadow-[0_0_28px_rgba(54,169,154,0.35)] active:scale-95"
                >
                    {/* Animated shine */}
                    <span className="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                    <span className="relative">Download CV</span>


                    <span className="relative flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-white/20">
                        <svg
                            className="h-4 w-4 transition-transform duration-300 group-hover:animate-[downloadBounce_0.6s_ease-in-out_infinite]"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M12 3v12" />
                            <path d="m7 10 5 5 5-5" />
                            <path d="M5 21h14" />
                        </svg>
                    </span>

                </a>


                <button
                    type="button"
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="text-white md:hidden"
                >
                    {menuOpen ? <X /> : <Menu />}
                </button>
            </nav>

            {menuOpen && (
                <div className="flex flex-col gap-5 border-t border-white/10 bg-[#111719] px-6 py-6 md:hidden">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="text-gray-300 hover:text-[#36a99a]"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            )}
        </header>
    )
}
