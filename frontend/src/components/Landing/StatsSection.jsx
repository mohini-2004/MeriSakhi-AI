import React from "react";
import {
    ShieldCheck,
    MapPin,
    Users,
    HeartHandshake
} from "lucide-react";

const highlights = [
    {
        icon: ShieldCheck,
        number: "01",
        title: "Emergency Assistance",
        description:
            "Safety-focused emergency assistance designed to help users seek support when needed.",
        color: "#A86F8C",
        bg: "#F3E8EF"
    },
    {
        icon: MapPin,
        number: "02",
        title: "Smart Mobility",
        description:
            "Location awareness and journey-focused tools for more informed everyday travel.",
        color: "#8B82B8",
        bg: "#F0EFF8"
    },
    {
        icon: Users,
        number: "03",
        title: "Trusted Connections",
        description:
            "A personal guardian network concept that brings trusted contacts closer to your journey.",
        color: "#A86F8C",
        bg: "#F3E8EF"
    }
];

export default function StatsSection() {
    return (
        <section className="relative py-20 md:py-24 bg-white overflow-hidden">

            <div className="max-w-7xl mx-auto px-6 md:px-10">

                {/* Heading */}
                <div className="text-center max-w-3xl mx-auto mb-14">

                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3E8EF] text-[#A86F8C] text-xs font-bold uppercase tracking-widest mb-6">
                        <HeartHandshake size={15} />
                        What Drives Us
                    </span>

                    <h2
                        className="text-3xl md:text-4xl font-bold text-[#302A35] mb-5"
                        style={{ fontFamily: "Merriweather, serif" }}
                    >
                        Built Around What
                        <span className="text-[#A86F8C] italic"> Matters.</span>
                    </h2>

                    <p className="text-[#766D7C] text-base md:text-lg leading-8">
                        MeriSakhi AI brings together three important
                        focus areas to support women's safety and
                        smarter everyday mobility.
                    </p>

                </div>

                {/* Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {highlights.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.number}
                                className="group p-8 rounded-3xl bg-[#FCF9FC] border border-[#E8DDEB] hover:bg-white hover:shadow-xl hover:shadow-[#A86F8C]/10 hover:-translate-y-1 transition-all duration-300"
                            >

                                <div className="flex justify-between items-center mb-8">

                                    <span className="text-sm font-bold tracking-widest text-[#B9AAB9]">
                                        {item.number}
                                    </span>

                                    <div
                                        className="w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                                        style={{
                                            backgroundColor: item.bg
                                        }}
                                    >
                                        <Icon
                                            size={26}
                                            style={{ color: item.color }}
                                        />
                                    </div>

                                </div>

                                <h3 className="text-xl font-bold text-[#302A35] mb-3">
                                    {item.title}
                                </h3>

                                <p className="text-sm text-[#766D7C] leading-7">
                                    {item.description}
                                </p>

                            </div>
                        );
                    })}

                </div>

                {/* Bottom Message */}
                <div className="mt-12 text-center">
                    <p className="text-sm text-[#766D7C] flex items-center justify-center gap-2">
                        <HeartHandshake size={17} className="text-[#A86F8C]" />
                        Technology with empathy. Mobility with awareness.
                    </p>
                </div>

            </div>

        </section>
    );
}