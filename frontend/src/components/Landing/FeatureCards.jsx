import React from "react";
import {
    MapPin,
    ShieldAlert,
    Users,
    ArrowUpRight,
    HeartHandshake
} from "lucide-react";

const FEATURE_DATA = [
    {
        title: "Safety Map & Location Awareness",
        description:
            "Explore location-based information and journey awareness tools designed to support more informed travel decisions.",
        icon: MapPin,
        bgColor: "#F3E8EF",
        iconColor: "#A86F8C",
        label: "Smart Mobility"
    },
    {
        title: "Emergency SOS Assistance",
        description:
            "An emergency assistance feature designed to help users initiate an SOS request when they need support.",
        icon: ShieldAlert,
        bgColor: "#FCECEF",
        iconColor: "#D9364F",
        label: "Emergency Support"
    },
    {
        title: "Guardian Network",
        description:
            "Create a personal circle of trusted contacts to support communication and journey awareness.",
        icon: Users,
        bgColor: "#F0EFF8",
        iconColor: "#8B82B8",
        label: "Trusted Connections"
    }
];

export default function FeatureCards() {
    return (
        <section className="py-24 md:py-28 bg-[#FCF9FC]">

            <div className="max-w-7xl mx-auto px-6 md:px-10">

                {/* Heading */}
                <div className="text-center mb-16 max-w-3xl mx-auto">

                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3E8EF] text-[#A86F8C] text-xs font-bold uppercase tracking-widest mb-6">
                        <HeartHandshake size={15} />
                        Made with Purpose
                    </span>

                    <h2
                        className="font-bold text-3xl md:text-5xl text-[#302A35] leading-tight mb-5"
                        style={{ fontFamily: "Merriweather, serif" }}
                    >
                        A Thoughtful Approach
                        <br />
                        <span className="text-[#A86F8C] italic">
                            to Everyday Safety.
                        </span>
                    </h2>

                    <p className="text-[#766D7C] text-base md:text-lg leading-8">
                        Discover the core capabilities of MeriSakhi AI,
                        bringing together safety awareness, emergency
                        assistance and trusted connections.
                    </p>

                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

                    {FEATURE_DATA.map((feature, idx) => {
                        const Icon = feature.icon;

                        return (
                            <article
                                key={idx}
                                className="group bg-white rounded-3xl p-8 md:p-9 border border-[#E8DDEB] shadow-sm hover:shadow-xl hover:shadow-[#A86F8C]/10 hover:-translate-y-2 transition-all duration-300"
                            >

                                {/* Icon */}
                                <div
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300"
                                    style={{
                                        backgroundColor: feature.bgColor
                                    }}
                                >
                                    <Icon
                                        size={29}
                                        strokeWidth={1.7}
                                        style={{
                                            color: feature.iconColor
                                        }}
                                    />
                                </div>

                                {/* Label */}
                                <span
                                    className="inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4"
                                    style={{
                                        backgroundColor: feature.bgColor,
                                        color: feature.iconColor
                                    }}
                                >
                                    {feature.label}
                                </span>

                                {/* Content */}
                                <h3 className="font-bold text-xl md:text-2xl text-[#302A35] mb-4 leading-snug">
                                    {feature.title}
                                </h3>

                                <p className="text-sm text-[#766D7C] leading-7">
                                    {feature.description}
                                </p>

                                {/* Bottom Accent */}
                                <div className="flex justify-end mt-7">
                                    <ArrowUpRight
                                        size={20}
                                        className="text-[#A86F8C] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                                    />
                                </div>

                            </article>
                        );
                    })}

                </div>

            </div>

        </section>
    );
}