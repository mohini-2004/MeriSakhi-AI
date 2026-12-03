import React from "react";
import {
    UserPlus,
    Users,
    ShieldCheck,
    ArrowRight,
    MapPin
} from "lucide-react";

const STEPS = [
    {
        number: "01",
        icon: UserPlus,
        title: "Create Your Account",
        description:
            "Get started by creating your MeriSakhi AI account and setting up your personal profile.",
        color: "#A86F8C",
        background: "#F3E8EF"
    },
    {
        number: "02",
        icon: Users,
        title: "Build Your Trusted Circle",
        description:
            "Add family members or friends you trust to create your personal guardian network.",
        color: "#8B82B8",
        background: "#F0EFF8"
    },
    {
        number: "03",
        icon: ShieldCheck,
        title: "Explore Safety Features",
        description:
            "Explore location awareness, emergency assistance and other tools designed to support safer journeys.",
        color: "#A86F8C",
        background: "#F3E8EF"
    }
];

export default function HowItWorksSection() {
    return (
        <section className="py-24 md:py-28 bg-white">

            <div className="max-w-7xl mx-auto px-6 md:px-10">

                {/* Heading */}
                <div className="text-center max-w-3xl mx-auto mb-20">

                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3E8EF] text-[#A86F8C] text-xs font-bold uppercase tracking-widest mb-6">
                        <MapPin size={14} />
                        Your Journey Begins Here
                    </span>

                    <h2
                        className="text-3xl md:text-5xl font-bold text-[#302A35] leading-tight mb-6"
                        style={{ fontFamily: "Merriweather, serif" }}
                    >
                        Getting Started
                        <br />
                        <span className="text-[#A86F8C] italic">
                            Is Simple.
                        </span>
                    </h2>

                    <p className="text-base md:text-lg text-[#766D7C] leading-8">
                        A simple journey from setting up your profile
                        to exploring the safety-focused tools of MeriSakhi AI.
                    </p>

                </div>

                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative">

                    {/* Connector */}
                    <div className="hidden md:block absolute top-[65px] left-[22%] right-[22%] border-t-2 border-dashed border-[#E8B9C9]"></div>

                    {STEPS.map((step) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={step.number}
                                className="relative z-10 flex flex-col items-center text-center"
                            >

                                {/* Icon */}
                                <div
                                    className="w-[130px] h-[130px] rounded-[36px] flex items-center justify-center mb-7 border border-white shadow-lg shadow-[#A86F8C]/10 transition-transform duration-300 hover:-translate-y-2"
                                    style={{
                                        backgroundColor: step.background
                                    }}
                                >
                                    <Icon
                                        size={48}
                                        strokeWidth={1.5}
                                        style={{ color: step.color }}
                                    />
                                </div>

                                {/* Number */}
                                <span className="text-xs font-bold tracking-[0.25em] text-[#A86F8C] mb-4">
                                    STEP {step.number}
                                </span>

                                {/* Title */}
                                <h3 className="text-xl md:text-2xl font-bold text-[#302A35] mb-4">
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p className="text-sm text-[#766D7C] leading-7 max-w-xs">
                                    {step.description}
                                </p>

                            </div>
                        );
                    })}

                </div>

                {/* Bottom Message */}
                <div className="mt-20 text-center">

                    <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#FCF9FC] border border-[#E8DDEB]">

                        <ShieldCheck
                            size={21}
                            className="text-[#A86F8C]"
                        />

                        <p className="text-sm text-[#766D7C]">
                            Your safety journey starts with informed choices.
                        </p>

                        <ArrowRight
                            size={17}
                            className="text-[#A86F8C]"
                        />

                    </div>

                </div>

            </div>

        </section>
    );
}