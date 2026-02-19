"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useCallback, useEffect } from "react";

const navItems = [
    {
        label: "Home",
        href: "/",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
        ),
        activeIcon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <path d="M12 2.1L1 12h3v9a1 1 0 001 1h5v-6h4v6h5a1 1 0 001-1v-9h3L12 2.1z" />
            </svg>
        ),
    },
    {
        label: "Blog",
        href: "/blog",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
        ),
        activeIcon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                <rect x="3" y="20" width="18" height="1.5" rx="0.75" />
            </svg>
        ),
    },
    {
        label: "About",
        href: "/about",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
            </svg>
        ),
        activeIcon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <circle cx="12" cy="7" r="4" />
                <path d="M4 21v-2a4 4 0 014-4h8a4 4 0 014 4v2H4z" />
            </svg>
        ),
    },
    {
        label: "Contact",
        href: "/contact",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
            </svg>
        ),
        activeIcon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <path d="M2 6c0-1.1.9-2 2-2h16a2 2 0 012 2l-10 7L2 6z" />
                <path d="M2 8l10 7 10-7v10a2 2 0 01-2 2H4a2 2 0 01-2-2V8z" />
            </svg>
        ),
    },
];

// iOS 26 bounce animation on tap
function TabItem({ item, isActive }: { item: typeof navItems[0]; isActive: boolean }) {
    const iconControls = useAnimation();

    const handleTap = useCallback(() => {
        iconControls.start({
            y: [0, -5, 1, 0],
            scale: [1, 1.15, 0.95, 1],
            transition: {
                duration: 0.5,
                times: [0, 0.25, 0.6, 1],
                ease: "easeOut",
            },
        });
    }, [iconControls]);

    useEffect(() => {
        if (!isActive) {
            iconControls.start({
                y: 0,
                scale: 1,
                transition: { duration: 0.2, ease: "easeOut" },
            });
            return;
        }

        // Subtle Telegram-like active icon settle animation.
        iconControls.start({
            y: [0, -2, 0],
            scale: [1, 1.06, 1],
            transition: {
                duration: 0.34,
                times: [0, 0.45, 1],
                ease: "easeOut",
            },
        });
    }, [isActive, iconControls]);

    return (
        <Link
            href={item.href}
            onClick={handleTap}
            className="relative flex flex-col items-center justify-center flex-1 h-[54px] rounded-full touch-manipulation"
        >
            {/* Active pill — large, prominent, light gray/white oval */}
            {isActive && (
                <motion.div
                    layoutId="ios26-pill"
                    className="absolute inset-[3px] rounded-full liquid-glass-pill"
                    style={{
                        background:
                            "linear-gradient(180deg, rgba(255,255,255,0.64) 0%, rgba(255,255,255,0.36) 52%, rgba(223,233,255,0.28) 100%)",
                        backdropFilter: "blur(22px) saturate(190%) brightness(1.03)",
                        WebkitBackdropFilter: "blur(22px) saturate(190%) brightness(1.03)",
                        border: "0.5px solid rgba(255,255,255,0.58)",
                        boxShadow:
                            "0 1px 4px rgba(0,0,0,0.05), " +
                            "0 2px 10px rgba(59,130,246,0.08), " +
                            "inset 0 1.1px 0 rgba(255,255,255,0.86), " +
                            "inset 0 -0.5px 0 rgba(0,0,0,0.04)",
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 32,
                    }}
                />
            )}

            {/* Icon with bounce */}
            <motion.div animate={iconControls} className="relative z-10">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                        key={isActive ? "filled" : "outline"}
                        initial={{ opacity: 0, scale: 0.88, y: 4, rotate: -6, filter: "blur(1.5px)" }}
                        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 0.88, y: -4, rotate: 6, filter: "blur(1.5px)" }}
                        transition={{
                            duration: 0.23,
                            ease: [0.2, 0.9, 0.3, 1],
                        }}
                        className={`block [&>svg]:h-[22px] [&>svg]:w-[22px] ${isActive ? "text-blue-500" : "text-gray-800"}`}
                    >
                        {isActive ? item.activeIcon : item.icon}
                    </motion.span>
                </AnimatePresence>
            </motion.div>

            {/* Label — always visible, dark for inactive, blue for active */}
            <span
                className={`relative z-10 text-[10px] font-semibold leading-none mt-[2px] ${isActive ? "text-blue-500" : "text-gray-800"
                    }`}
            >
                {item.label}
            </span>
        </Link>
    );
}

interface NavPillsProps {
    variant?: "top" | "bottom";
}

export default function NavPills({ variant = "top" }: NavPillsProps) {
    const pathname = usePathname();

    if (variant === "bottom") {
        // iOS 26 Liquid Glass tab bar — matching Apple Music: translucent, content colors bleed through
        return (
            <div className="fixed bottom-4 left-0 right-0 z-[100] md:hidden pointer-events-none safe-bottom">
                <div className="flex justify-center px-3 pointer-events-auto">
                    <nav
                        className="relative liquid-glass-bar flex items-center w-full max-w-[88vw] px-[5px] py-[4px] rounded-[999px] overflow-hidden"
                        style={{
                            background:
                                "linear-gradient(165deg, " +
                                "rgba(255,255,255,0.56) 0%, " +
                                "rgba(245,248,255,0.36) 34%, " +
                                "rgba(226,237,255,0.32) 66%, " +
                                "rgba(255,255,255,0.50) 100%)",
                            backdropFilter: "blur(72px) saturate(190%) brightness(1.03)",
                            WebkitBackdropFilter: "blur(72px) saturate(190%) brightness(1.03)",
                            border: "0.5px solid rgba(255,255,255,0.52)",
                            boxShadow:
                                "0 0 0 0.5px rgba(255,255,255,0.22), " +
                                "0 8px 26px rgba(0,0,0,0.09), " +
                                "0 2px 8px rgba(0,0,0,0.05), " +
                                "inset 0 1.2px 0 rgba(255,255,255,0.62), " +
                                "inset 0 -0.5px 0 rgba(0,0,0,0.05)",
                        }}
                    >
                        {/* Specular highlight — top edge refraction */}
                        <motion.div
                            aria-hidden
                            className="absolute -top-[36%] -left-[22%] h-[172%] w-[62%] pointer-events-none z-0"
                            style={{
                                background:
                                    "radial-gradient(closest-side, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.10) 46%, transparent 82%)",
                                filter: "blur(4px)",
                            }}
                            animate={{ x: ["0%", "12%", "0%"] }}
                            transition={{ duration: 9, ease: "easeInOut", repeat: Infinity }}
                        />
                        <div
                            className="absolute top-0 left-[6%] right-[6%] h-[1px] pointer-events-none z-0"
                            style={{
                                background:
                                    "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.8) 30%, rgba(255,255,255,0.9) 50%, rgba(255,255,255,0.8) 70%, transparent 100%)",
                            }}
                        />
                        {navItems.map((item) => {
                            const isActive =
                                item.href === "/"
                                    ? pathname === "/"
                                    : pathname.startsWith(item.href);
                            return <TabItem key={item.href} item={item} isActive={isActive} />;
                        })}
                    </nav>
                </div>
            </div>
        );
    }

    // Desktop top pill bar
    return (
        <nav className="hidden md:flex items-center gap-0.5 bg-gray-100/80 rounded-full p-0.5 backdrop-blur-sm">
            {navItems.map((item) => {
                const isActive =
                    item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        data-cursor="pointer"
                        className="relative flex items-center gap-1 px-3 py-1 rounded-full text-[12px] font-medium transition-colors"
                    >
                        {isActive && (
                            <motion.div
                                layoutId="top-pill"
                                className="absolute inset-0 bg-white rounded-full shadow-sm"
                                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                            />
                        )}
                        <span className={`relative z-10 transition-colors [&>svg]:h-[16px] [&>svg]:w-[16px] ${isActive ? "text-blue-500" : "text-gray-400"}`}>
                            {item.icon}
                        </span>
                        <span className={`relative z-10 transition-colors ${isActive ? "text-gray-900" : "text-gray-500 hover:text-gray-700"}`}>
                            {item.label}
                        </span>
                    </Link>
                );
            })}
        </nav>
    );
}
