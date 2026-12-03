import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../utils/constants";
import {
    Check,
    ShieldCheck,
    MapPin,
    Users,
    Heart,
    ArrowRight,
    Sparkles
} from "lucide-react";

const features = [
    {
        icon: ShieldCheck,
        title: "Emergency Assistance",
        description: "Safety-focused emergency support features."
    },
    {
        icon: MapPin,
        title: "Location Awareness",
        description: "Location-based tools for journey awareness."
    },
    {
        icon: Users,
        title: "Guardian Network",
        description: "Connect with your trusted circle."
    },
    {
        icon: Heart,
        title: "Women-Centric Design",
        description: "A platform designed around everyday safety needs."
    }
];

export default function PricingSection() {
    return (
        <section className="py-24 md:py-28 bg-[#FCF9FC]">

            <div className="max-w-6xl mx-auto px-6 md:px-10">

                {/* Heading */}
                <div className="text-center max-w-3xl mx-auto mb-14">

                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3E8EF] text-[#A86F8C] text-xs font-bold uppercase tracking-widest mb-6">
                        <Sparkles size={15} />
                        Explore MeriSakhi AI
                    </span>

                    <h2
                        className="text-3xl md:text-5xl font-bold text-[#302A35] mb-6"
                        style={{ fontFamily: "Merriweather, serif" }}
                    >
                        One Vision.
                        <span className="text-[#A86F8C] italic">
                            {" "}Multiple Possibilities.
                        </span>
                    </h2>

                    <p className="text-[#766D7C] text-base md:text-lg leading-8">
                        Discover the key capabilities being developed
                        as part of MeriSakhi AI, an academic project
                        focused on women's safety and smart mobility.
                    </p>

                </div>

                {/* Main Card */}
                <div className="relative bg-white border border-[#E8DDEB] rounded-[32px] p-8 md:p-12 shadow-xl shadow-[#A86F8C]/5 overflow-hidden">

                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#F3E8EF]/70 rounded-full blur-3xl -z-0" />

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                        {/* Left */}
                        <div>

                            <div className="inline-flex items-center gap-2 bg-[#F3E8EF] text-[#A86F8C] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                                <ShieldCheck size={15} />
                                Academic Project
                            </div>

                            <h3
                                className="text-3xl md:text-4xl font-bold text-[#302A35] mb-5"
                                style={{ fontFamily: "Merriweather, serif" }}
                            >
                                Technology with a Purpose.
                            </h3>

                            <p className="text-[#766D7C] leading-8 mb-8">
                                Our goal is to bring together thoughtful
                                technology and women-centric design to
                                support safer and more informed journeys.
                            </p>

                            <Link
                                to={ROUTES.SIGNUP}
                                className="inline-flex items-center gap-3 bg-[#A86F8C] text-white font-bold text-sm px-7 py-4 rounded-xl hover:bg-[#925B78] transition-all duration-300 shadow-lg shadow-[#A86F8C]/20"
                            >
                                Get Started
                                <ArrowRight size={18} />
                            </Link>

                        </div>

                        {/* Right - Feature List */}
                        <div className="space-y-5">

                            {features.map((feature, index) => {
                                const Icon = feature.icon;

                                return (
                                    <div
                                        key={index}
                                        className="flex items-start gap-4 p-4 rounded-2xl bg-[#FCF9FC] border border-[#E8DDEB] hover:border-[#D7B4C6] transition-colors duration-300"
                                    >

                                        <div className="w-12 h-12 shrink-0 rounded-xl bg-[#F3E8EF] flex items-center justify-center">
                                            <Icon
                                                size={23}
                                                className="text-[#A86F8C]"
                                            />
                                        </div>

                                        <div className="flex-1">
                                            <h4 className="font-bold text-[#302A35] mb-1">
                                                {feature.title}
                                            </h4>

                                            <p className="text-sm text-[#766D7C] leading-6">
                                                {feature.description}
                                            </p>
                                        </div>

                                        <Check
                                            size={19}
                                            className="text-[#8B82B8] mt-1 shrink-0"
                                        />

                                    </div>
                                );
                            })}

                        </div>

                    </div>

                </div>

                {/* Bottom Note */}
                <p className="text-center text-xs text-[#766D7C] mt-7">
                    MeriSakhi AI is currently under development.
                    Feature availability depends on implementation and testing.
                </p>

            </div>

        </section>
    );
}