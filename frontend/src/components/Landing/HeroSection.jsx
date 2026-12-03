import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../utils/constants";
import {
    ShieldCheck,
    MapPin,
    Users,
    Heart,
    ArrowRight,
    Navigation,
    Bell
} from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative min-h-[750px] flex items-center overflow-hidden bg-[#FCF9FC]">

            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8B9C9]/20 rounded-full blur-3xl" />

            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#8B82B8]/10 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-6 md:px-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-14 items-center relative z-10 py-20">

                {/* Left Content */}
                <div className="space-y-8">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-[#F3E8EF] px-4 py-2 rounded-full border border-[#E8B9C9]/40">

                        <ShieldCheck size={16} className="text-[#A86F8C]" />

                        <span className="text-xs font-bold uppercase tracking-widest text-[#A86F8C]">
                            Women's Safety & Smart Mobility
                        </span>

                    </div>

                    {/* Heading */}
                    <h1
                        className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#302A35] leading-tight tracking-tight"
                        style={{ fontFamily: "Merriweather, serif" }}
                    >
                        Your Journey.

                        <br />

                        Your Freedom.

                        <br />

                        <span className="text-[#A86F8C] italic">
                            Your Safety.
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="text-base md:text-lg text-[#766D7C] leading-8 max-w-xl">
                        Meet MeriSakhi AI — an AI-assisted women's safety
                        and smart mobility platform designed to support
                        safer everyday journeys through emergency
                        assistance, location awareness and trusted connections.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4 pt-2">

                        <Link
                            to={ROUTES.SIGNUP}
                            className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-[#A86F8C] text-white font-bold text-sm hover:bg-[#925B78] transition-all duration-300 shadow-lg shadow-[#A86F8C]/20 hover:-translate-y-1"
                        >
                            Get Started
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            to={ROUTES.LOGIN}
                            className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-white text-[#A86F8C] font-bold text-sm border border-[#E8DDEB] hover:bg-[#F3E8EF] transition-all duration-300"
                        >
                            Login to Account
                        </Link>

                    </div>

                    {/* Feature Highlights */}
                    <div className="flex flex-wrap gap-x-7 gap-y-4 pt-6">

                        <div className="flex items-center gap-2 text-sm text-[#766D7C]">
                            <ShieldCheck size={18} className="text-[#A86F8C]" />
                            <span>Emergency Assistance</span>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-[#766D7C]">
                            <MapPin size={18} className="text-[#A86F8C]" />
                            <span>Location Awareness</span>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-[#766D7C]">
                            <Users size={18} className="text-[#A86F8C]" />
                            <span>Trusted Network</span>
                        </div>

                    </div>

                </div>

                {/* Right Visual */}
                <div className="relative flex justify-center items-center py-8">

                    {/* Main Card */}
                    <div className="relative w-full max-w-[430px] bg-white rounded-[32px] p-6 md:p-8 shadow-2xl shadow-[#A86F8C]/10 border border-[#E8DDEB]">

                        {/* Card Header */}
                        <div className="flex items-center justify-between mb-8">

                            <div className="flex items-center gap-3">

                                <div className="w-11 h-11 rounded-xl bg-[#F3E8EF] flex items-center justify-center">
                                    <ShieldCheck className="text-[#A86F8C]" size={25} />
                                </div>

                                <div>
                                    <h3 className="font-bold text-[#302A35]">
                                        MeriSakhi AI
                                    </h3>

                                    <p className="text-xs text-[#766D7C]">
                                        Your safety companion
                                    </p>
                                </div>

                            </div>

                            <div className="w-9 h-9 rounded-full bg-[#F0EFF8] flex items-center justify-center">
                                <Bell size={17} className="text-[#8B82B8]" />
                            </div>

                        </div>

                        {/* Map Illustration */}
                        <div className="relative h-64 rounded-2xl overflow-hidden bg-gradient-to-br from-[#F3E8EF] to-[#F0EFF8]">

                            {/* Decorative Map Lines */}
                            <svg
                                viewBox="0 0 400 260"
                                className="absolute inset-0 w-full h-full"
                                preserveAspectRatio="xMidYMid slice"
                            >
                                <path
                                    d="M-20 70 C80 20 120 180 220 110 S350 40 430 100"
                                    fill="none"
                                    stroke="#D9C5D8"
                                    strokeWidth="15"
                                    strokeLinecap="round"
                                />

                                <path
                                    d="M70 -20 C100 80 210 100 180 290"
                                    fill="none"
                                    stroke="#FFFFFF"
                                    strokeWidth="12"
                                    strokeLinecap="round"
                                />

                                <path
                                    d="M300 -20 C270 80 330 150 420 220"
                                    fill="none"
                                    stroke="#FFFFFF"
                                    strokeWidth="10"
                                    strokeLinecap="round"
                                />

                                <path
                                    d="M20 220 L140 170 L240 190 L380 130"
                                    fill="none"
                                    stroke="#D9C5D8"
                                    strokeWidth="8"
                                    strokeLinecap="round"
                                />
                            </svg>

                            {/* Location Marker */}
                            <div className="absolute top-16 left-20 w-11 h-11 rounded-full bg-[#A86F8C] flex items-center justify-center shadow-lg shadow-[#A86F8C]/30 border-4 border-white">
                                <MapPin size={19} className="text-white" />
                            </div>

                            <div className="absolute bottom-14 right-16 w-10 h-10 rounded-full bg-[#8B82B8] flex items-center justify-center shadow-lg border-4 border-white">
                                <Navigation size={17} className="text-white" />
                            </div>

                            {/* Map Label */}
                            <div className="absolute top-5 right-5 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg text-xs font-semibold text-[#766D7C]">
                                Journey Awareness
                            </div>

                        </div>

                        {/* Feature Cards */}
                        <div className="grid grid-cols-2 gap-4 mt-6">

                            <div className="p-4 rounded-2xl bg-[#F3E8EF]/70">
                                <ShieldCheck size={21} className="text-[#A86F8C] mb-3" />

                                <p className="text-sm font-bold text-[#302A35]">
                                    Emergency SOS
                                </p>

                                <p className="text-xs text-[#766D7C] mt-1">
                                    Assistance feature
                                </p>
                            </div>

                            <div className="p-4 rounded-2xl bg-[#F0EFF8]">
                                <Users size={21} className="text-[#8B82B8] mb-3" />

                                <p className="text-sm font-bold text-[#302A35]">
                                    Guardian Network
                                </p>

                                <p className="text-xs text-[#766D7C] mt-1">
                                    Trusted connections
                                </p>
                            </div>

                        </div>

                        {/* Bottom Note */}
                        <div className="flex items-center justify-center gap-2 mt-6 text-xs text-[#766D7C]">
                            <Heart size={14} className="text-[#A86F8C]" />
                            <span>Technology designed with care</span>
                        </div>

                    </div>

                    {/* Decorative Circle */}
                    <div className="absolute -z-10 w-[380px] h-[380px] rounded-full border border-[#E8B9C9]/40" />

                </div>

            </div>

        </section>
    );
}