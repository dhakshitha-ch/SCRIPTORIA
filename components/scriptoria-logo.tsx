"use client"

export default function ScriptoriaLogo({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 200 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="logoGradient" x1="0" y1="0" x2="200" y2="120" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6ee2f5" />
                    <stop offset="1" stopColor="#6454f0" />
                </linearGradient>
            </defs>

            {/* Main Film Strip frame */}
            <rect x="10" y="30" width="180" height="60" rx="4" stroke="url(#logoGradient)" strokeWidth="6" />

            {/* Top Perforations */}
            <path d="M20 40h10v10h-10zM40 40h10v10h-10zM60 40h10v10h-10zM80 40h10v10h-10zM100 40h10v10h-10zM120 40h10v10h-10zM140 40h10v10h-10zM160 40h10v10h-10z" fill="url(#logoGradient)" fillOpacity="0.4" />

            {/* Bottom Perforations */}
            <path d="M20 70h10v10h-10zM40 70h10v10h-10zM60 70h10v10h-10zM80 70h10v10h-10zM100 70h10v10h-10zM120 70h10v10h-10zM140 70h10v10h-10zM160 70h10v10h-10z" fill="url(#logoGradient)" fillOpacity="0.4" />

            {/* Dividers */}
            <line x1="70" y1="30" x2="70" y2="90" stroke="url(#logoGradient)" strokeWidth="4" />
            <line x1="130" y1="30" x2="130" y2="90" stroke="url(#logoGradient)" strokeWidth="4" />

            {/* Play Button Triangle in Center Frame */}
            <path
                d="M93 50 L113 60 L93 70 Z"
                stroke="url(#logoGradient)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />

            {/* Top Marker Arrow */}
            <path d="M90 10 L110 10 L100 25 Z" stroke="url(#logoGradient)" strokeWidth="4" fill="none" />

            {/* Bottom Marker Arrow */}
            <path d="M90 110 L110 110 L100 95 Z" stroke="url(#logoGradient)" strokeWidth="4" fill="none" />

            {/* Center line connecting markers */}
            <line x1="100" y1="25" x2="100" y2="30" stroke="url(#logoGradient)" strokeWidth="4" />
            <line x1="100" y1="90" x2="100" y2="95" stroke="url(#logoGradient)" strokeWidth="4" />

        </svg>
    )
}
