"use client";

import Image from "next/image";

export default function ProfileImage() {
    return (
        <div className="relative w-32 h-32 md:w-40 md:h-40 mb-6">
            {/* Glowing background effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-primary to-teal-secondary blur-lg opacity-50" />

            {/* Static Image Container with Border */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-emerald-primary/50 shadow-[0_0_30px_rgba(16,185,129,0.3)] z-10">
                <Image
                    src="/profile.png"
                    alt="Rian Block Serena"
                    fill
                    className="object-cover"
                    priority
                />
            </div>
        </div>
    );
}
