import React from "react";
import {
    MapPin,
    ShieldAlert,
    Users,
    ArrowUpRight,
    Navigation,
    LockKeyhole
} from "lucide-react";

const features = [
    {
        number: "01",
        title: "Safety Map & Location Awareness",
        description:
            "Explore location-based information and understand your surroundings while planning your everyday journeys.",
        icon: MapPin,
        color: "#A86F8C",
        background: "#F3E8EF",
        tag: "Smart Mobility"
    },
    {
        number: "02",
        title: "Emergency SOS Assistance",
        description:
            "An emergency assistance feature designed to help users initiate an SOS request and reach their trusted contacts.",
        icon: ShieldAlert,
        color: "#D9364F",
        background: "#FCECEF",
        tag: "Emergency Support"
    },
    {
        number: "03",
        title: "Trusted Guardian Network",
        description:
            "Build a personal circle of trusted contacts to support journey awareness and communication.",
        icon: Users,
        color: "#8B82B8",
        background: "#F0EFF8",
        tag: "Trusted Connections"
    }
];

export default function FeaturesSection() {
    return (
        <section className="py-24 md:py-28 bg-[#FCF9FC]">

            <div className="max-w-7xl mx-auto px-6 md:px-10">

                {/* Section Heading */}
                <div className="max-w-3xl mx-auto text-center mb-16">

                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3E8EF] text-[#A86F8C] text-xs font-bold uppercase tracking-widest mb-6">
                        <LockKeyhole size={14} />
                        Designed Around Your Safety
                    </span>

                    <h2
                        className="text-3xl md:text-5xl font-bold text-[#302A35] leading-tight mb-6"
                        style={{ fontFamily: "Merriweather, serif" }}
                    >
                        Thoughtful Features.
                        <br />
                        <span className="text-[#A86F8C] italic">
                            Meaningful Support.
                        </span>
                    </h2>

                    <p className="text-base md:text-lg text-[#766D7C] leading-8">
                        MeriSakhi AI brings together safety-focused
                        tools and smart mobility concepts to support
                        women in their everyday journeys.
                    </p>

                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <article
                                key={feature.number}
                                className="group relative bg-white p-8 md:p-9 rounded-3xl border border-[#E8DDEB] shadow-sm hover:shadow-xl hover:shadow-[#A86F8C]/10 hover:-translate-y-2 transition-all duration-300 overflow-hidden"
                            >

                                {/* Number */}
                                <div className="flex items-center justify-between mb-9">

                                    <span className="text-sm font-bold text-[#B9AAB9] tracking-widest">
                                        {feature.number}
                                    </span>

                                    <span
                                        className="w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                                        style={{
                                            backgroundColor: feature.background
                                        }}
                                    >
                                        <Icon
                                            size={27}
                                            style={{ color: feature.color }}
                                        />
                                    </span>

                                </div>

                                {/* Content */}
                                <span
                                    className="inline-block text-[10px] font-bold uppercase tracking-widest mb-4 px-3 py-1.5 rounded-full"
                                    style={{
                                        backgroundColor: feature.background,
                                        color: feature.color
                                    }}
                                >
                                    {feature.tag}
                                </span>

                                <h3 className="text-xl md:text-2xl font-bold text-[#302A35] mb-4 leading-snug">
                                    {feature.title}
                                </h3>

                                <p className="text-sm text-[#766D7C] leading-7">
                                    {feature.description}
                                </p>

                                {/* Bottom Accent */}
                                <div
                                    className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500"
                                    style={{
                                        backgroundColor: feature.color
                                    }}
                                />

                            </article>
                        );
                    })}

                </div>

                {/* Bottom Note */}
                <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">

                    <Navigation
                        size={17}
                        className="text-[#A86F8C]"
                    />

                    <p className="text-sm text-[#766D7C]">
                        Built with a vision to make everyday mobility
                        more informed and safety-conscious.
                    </p>

                    <ArrowUpRight
                        size={17}
                        className="text-[#A86F8C]"
                    />

                </div>

            </div>

        </section>
    );
}