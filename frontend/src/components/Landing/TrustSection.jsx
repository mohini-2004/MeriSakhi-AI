import React from "react";
import {
    ShieldCheck,
    LockKeyhole,
    MapPin,
    Users,
    HeartHandshake,
    CheckCircle2
} from "lucide-react";

const COMMITMENTS = [
    {
        icon: ShieldCheck,
        title: "Safety-Focused Design",
        description:
            "Features are designed around women's everyday safety and emergency assistance needs."
    },
    {
        icon: MapPin,
        title: "Location Awareness",
        description:
            "Location-based features aim to help users stay aware of their journeys, subject to permissions."
    },
    {
        icon: Users,
        title: "Trusted Connections",
        description:
            "A guardian network concept encourages users to stay connected with people they trust."
    },
    {
        icon: LockKeyhole,
        title: "Privacy Awareness",
        description:
            "User permissions and responsible handling of personal information are important design priorities."
    }
];

export default function TrustSection() {
    return (
        <section className="py-20 md:py-24 bg-white">

            <div className="max-w-7xl mx-auto px-6 md:px-10">

                {/* Section Heading */}
                <div className="text-center max-w-3xl mx-auto mb-16">

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3E8EF] mb-6">
                        <HeartHandshake className="w-4 h-4 text-[#A86F8C]" />

                        <span className="text-xs font-bold uppercase tracking-widest text-[#A86F8C]">
                            Our Commitment
                        </span>
                    </div>

                    <h2
                        className="text-3xl md:text-4xl font-bold text-[#302A35] mb-5"
                        style={{ fontFamily: "Merriweather, serif" }}
                    >
                        Safety, Trust & Technology
                    </h2>

                    <p className="text-[#766D7C] text-base md:text-lg leading-relaxed">
                        We believe technology should empower women with
                        better awareness, trusted connections and
                        accessible safety-focused tools.
                    </p>

                </div>

                {/* Commitment Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                    {COMMITMENTS.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={index}
                                className="p-7 rounded-2xl bg-[#FCF9FC] border border-[#E8DDEB] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                            >

                                <div className="w-12 h-12 rounded-xl bg-[#F3E8EF] flex items-center justify-center mb-6">
                                    <Icon
                                        size={23}
                                        className="text-[#A86F8C]"
                                    />
                                </div>

                                <h3
                                    className="text-lg font-bold text-[#302A35] mb-3"
                                    style={{ fontFamily: "Merriweather, serif" }}
                                >
                                    {item.title}
                                </h3>

                                <p className="text-sm text-[#766D7C] leading-7">
                                    {item.description}
                                </p>

                            </div>
                        );
                    })}

                </div>

                {/* Bottom Note */}
                <div className="mt-12 p-6 md:p-8 rounded-2xl bg-gradient-to-r from-[#F3E8EF] to-[#F0EFF8] flex flex-col md:flex-row items-center gap-5">

                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-6 h-6 text-[#A86F8C]" />
                    </div>

                    <div>
                        <h3 className="font-bold text-[#302A35] mb-1">
                            Built with a meaningful purpose
                        </h3>

                        <p className="text-sm text-[#766D7C] leading-6">
                            MeriSakhi AI is an academic project under development.
                            Features and integrations are being developed and
                            tested as part of the project.
                        </p>
                    </div>

                </div>

            </div>

        </section>
    );
}