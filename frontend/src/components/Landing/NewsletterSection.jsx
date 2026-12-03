import React from "react";
import { Bell, ShieldCheck, ArrowRight, Heart } from "lucide-react";

export default function NewsletterSection() {
    return (
        <section className="py-20 md:py-24 bg-gradient-to-b from-[#F3E8EF] to-[#FCF9FC]">

            <div className="max-w-3xl mx-auto px-6 text-center">

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-[#E8DDEB] flex items-center justify-center mx-auto mb-7">
                    <Bell className="w-7 h-7 text-[#A86F8C]" />
                </div>

                {/* Heading */}
                <h2
                    className="text-3xl md:text-4xl font-bold text-[#302A35] mb-5"
                    style={{ fontFamily: "Merriweather, serif" }}
                >
                    Stay Connected with MeriSakhi AI
                </h2>

                <p className="text-[#766D7C] text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-9">
                    Follow our journey as we develop technology
                    focused on women's safety, smarter mobility
                    and trusted connections.
                </p>

                {/* Project Status Card */}
                <div className="bg-white border border-[#E8DDEB] rounded-2xl p-6 md:p-8 shadow-sm">

                    <div className="flex items-center justify-center gap-2 mb-4">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#8B82B8]"></span>

                        <span className="text-xs font-bold uppercase tracking-widest text-[#8B82B8]">
                            Project in Development
                        </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#302A35] mb-3">
                        Be Part of a Safer Future
                    </h3>

                    <p className="text-sm text-[#766D7C] leading-7 mb-6">
                        MeriSakhi AI is currently being developed as
                        an academic project. Updates about new features
                        and project progress will be shared as development continues.
                    </p>

                    <a
                        href="https://github.com/mohini-2004/MeriSakhi-AI"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#A86F8C] text-white font-semibold text-sm hover:bg-[#925B78] transition-all duration-300 shadow-md shadow-[#A86F8C]/20"
                    >
                        Explore Our Project
                        <ArrowRight size={17} />
                    </a>

                </div>

                {/* Privacy Note */}
                <div className="flex flex-wrap items-center justify-center gap-2 mt-8 text-xs text-[#766D7C]">
                    <ShieldCheck size={15} className="text-[#A86F8C]" />
                    <span>Designed with safety and privacy awareness in mind.</span>
                    <Heart size={13} className="text-[#A86F8C]" />
                </div>

            </div>

        </section>
    );
}