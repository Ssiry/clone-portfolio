
import { useEffect, useState } from 'react'

interface PreloaderProps {
    onComplete: () => void
}

export default function Preloader({ onComplete }: PreloaderProps) {
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        const duration = 1400
        const interval = 20
        const increment = 100 / (duration / interval)

        const timer = setInterval(() => {
            setProgress((previous) => {
                const next = Math.min(previous + increment, 100)

                if (next >= 100) {
                    clearInterval(timer)
                    setTimeout(onComplete, 250)
                }

                return next
            })
        }, interval)

        return () => clearInterval(timer)
    }, [onComplete])

    return (
        <div className="fixed inset-0 z-9999 flex flex-col justify-between bg-[#111719] p-8 text-[#F8F7F2] md:p-12">

            <div className="text-2xl font-bold tracking-tight">
                HA<span className="text-[#36A99A]">.</span>
            </div>

            <div>
                <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
                    Building digital
                    <span className="block text-[#36A99A]">
                        experiences.
                    </span>
                </h1>

                <p className="mt-5 text-xs tracking-[0.2em] text-[#899694]">
                    INITIALIZING CREATIVE ENVIRONMENT...
                </p>
            </div>

            <div>
                <div className="mb-3 flex justify-between text-xs">
                    <span className="text-[#899694]">
                        LOADING PORTFOLIO
                    </span>
                    <span>{Math.floor(progress)}%</span>
                </div>

                <div className="h-0.5 overflow-hidden bg-[#303B3B]">
                    <div
                        className="h-full bg-[#36A99A] transition-[width] duration-75"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

        </div>
    )
}
