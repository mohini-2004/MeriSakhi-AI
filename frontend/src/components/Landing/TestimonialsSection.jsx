import React from "react";
import {
    ShieldCheck,
    MapPin,
    Users,
    Quote,
    HeartHandshake
} from "lucide-react";

export default function TestimonialsSection() {

    const highlights = [
        {
            icon: MapPin,
            title: "Location Awareness",
            description:
                "Designed to support location awareness and help users stay informed about their journeys.",
            tag: "Smart Mobility"
        },
        {
            icon: ShieldCheck,
            title: "Emergency Assistance",
            description:
                "An SOS-focused interface designed to make emergency assistance easier to access.",
            tag: "Safety First"
        },
        {
            icon: Users,
            title: "Trusted Connections",
            description:
                "A guardian network concept that helps users stay connected with people they trust.",
            tag: "Together, Safer"
        }
    ];

    return (
        <section className="py-20 lg:py-28 bg-[#FCF9FC]">

            {/* Heading */}
            <div className="max-w-3xl mx-auto px-6 text-center mb-16">

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3E8EF] mb-6">
                    <HeartHandshake className="w-4 h-4 text-[#A86F8C]" />

                    <span className="text-xs font-bold uppercase tracking-widest text-[#A86F8C]">
                        Our Vision
                    </span>
                </div>

                <h2
                    className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#302A35] mb-5"
                    style={{ fontFamily: "Merriweather, serif" }}
                >
                    Technology with a Purpose
                </h2>

                <p className="text-[#766D7C] text-base md:text-lg leading-relaxed">
                    MeriSakhi AI brings together safety-focused technology
                    and trusted connections to support more confident
                    everyday journeys.
                </p>

            </div>

            {/* Highlight Cards */}
            <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-7">

                {highlights.map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={index}
                            className="group bg-white p-8 md:p-9 rounded-3xl border border-[#E8DDEB] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                        >

                            {/* Icon */}
                            <div className="w-14 h-14 rounded-2xl bg-[#F3E8EF] flex items-center justify-center mb-7 group-hover:bg-[#A86F8C] transition-colors duration-300">

                                <Icon
                                    size={27}
                                    className="text-[#A86F8C] group-hover:text-white transition-colors duration-300"
                                />

                            </div>

                            {/* Tag */}
                            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#8B82B8] bg-[#F0EFF8] px-3 py-1.5 rounded-full mb-4">
                                {item.tag}
                            </span>

                            {/* Title */}
                            <h3
                                className="text-xl font-bold text-[#302A35] mb-4"
                                style={{ fontFamily: "Merriweather, serif" }}
                            >
                                {item.title}
                            </h3>

                            {/* Description */}
                            <p className="text-sm text-[#766D7C] leading-7">
                                {item.description}
                            </p>

                            <div className="mt-7 w-12 h-1 rounded-full bg-[#E8B9C9] group-hover:w-20 transition-all duration-300" />

                        </div>
                    );
                })}

            </div>

            {/* Bottom Message */}
            <div className="max-w-4xl mx-auto px-6 mt-16 text-center">

                <Quote className="w-8 h-8 text-[#A86F8C]/40 mx-auto mb-4" />

                <p
                    className="text-lg md:text-xl text-[#574D5D] italic leading-relaxed"
                    style={{ fontFamily: "Source Serif 4, serif" }}
                >
                    "Every journey deserves to feel a little safer.
                    Every woman deserves the freedom to move with confidence."
                </p>

                <p className="text-sm font-bold text-[#A86F8C] mt-5">
                    — The MeriSakhi AI Vision
                </p>

            </div>

        </section>
    );
}