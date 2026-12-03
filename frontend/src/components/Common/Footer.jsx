import React from "react";
import { Link } from "react-router-dom";
import {
    ShieldCheck,
    Heart,
    MapPin,
    Users,
    LayoutDashboard,
    ArrowUp
} from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "Dashboard", path: "/dashboard" },
        { name: "Safety Map", path: "/map" },
        { name: "Guardian Network", path: "/guardians" },
    ];

    const safetyLinks = [
        { name: "Emergency SOS", path: "/sos" },
        { name: "Wellness Guides", path: "/wellness" },
        { name: "Current Affairs", path: "/current-affairs" },
        { name: "Settings", path: "/settings" },
    ];

    return (
        <footer className="bg-[#302A35] text-white pt-16 pb-8">

            <div className="max-w-7xl mx-auto px-6 md:px-10">

                {/* Main Footer */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">

                    {/* Brand */}
                    <div className="lg:col-span-1">

                        <Link to="/" className="inline-flex items-center gap-3 mb-5">

                            <div className="w-11 h-11 rounded-xl bg-[#A86F8C] flex items-center justify-center">
                                <ShieldCheck size={25} className="text-white" />
                            </div>

                            <span className="text-xl font-bold tracking-tight">
                                MeriSakhi <span className="text-[#E8B9C9]">AI</span>
                            </span>

                        </Link>

                        <p className="text-white/65 text-sm leading-7 max-w-xs">
                            Your safety, your freedom, your journey.
                            Supporting safer everyday journeys through
                            technology and trusted connections.
                        </p>

                        <div className="flex items-center gap-2 mt-6 text-sm text-[#E8B9C9]">
                            <Heart size={15} />
                            <span>Made with purpose and care.</span>
                        </div>

                    </div>

                    {/* Quick Links */}
                    <div>

                        <h3 className="font-bold text-base mb-6">
                            Quick Links
                        </h3>

                        <ul className="space-y-4">

                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-white/60 hover:text-[#E8B9C9] transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}

                        </ul>

                    </div>

                    {/* Safety */}
                    <div>

                        <h3 className="font-bold text-base mb-6">
                            Safety & Support
                        </h3>

                        <ul className="space-y-4">

                            {safetyLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-white/60 hover:text-[#E8B9C9] transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}

                        </ul>

                    </div>

                    {/* Project Info */}
                    <div>

                        <h3 className="font-bold text-base mb-6">
                            About MeriSakhi AI
                        </h3>

                        <p className="text-sm text-white/60 leading-7 mb-5">
                            An AI-assisted women's safety and smart mobility
                            project focused on emergency assistance,
                            location awareness and trusted connections.
                        </p>

                        <div className="flex items-center gap-2 text-sm text-white/60">
                            <MapPin size={16} className="text-[#E8B9C9]" />
                            <span>Built for safer journeys</span>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-white/60 mt-3">
                            <Users size={16} className="text-[#E8B9C9]" />
                            <span>Safety through connection</span>
                        </div>

                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-5 pt-8">

                    <p className="text-xs text-white/45 text-center">
                        © {currentYear} MeriSakhi AI. All rights reserved.
                    </p>

                    <p className="text-xs text-white/45 flex items-center gap-2">
                        Designed with
                        <Heart size={12} className="text-[#E8B9C9]" />
                        for safer journeys.
                    </p>

                    <button
                        type="button"
                        onClick={() => window.scrollTo({
                            top: 0,
                            behavior: "smooth"
                        })}
                        className="flex items-center gap-2 text-xs text-[#E8B9C9] hover:text-white transition-colors"
                    >
                        Back to top
                        <ArrowUp size={14} />
                    </button>

                </div>

            </div>

        </footer>
    );
}