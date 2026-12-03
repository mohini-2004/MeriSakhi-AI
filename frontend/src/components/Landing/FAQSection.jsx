import React, { useState } from "react";
import {
    Plus,
    Minus,
    ShieldCheck,
    MapPin,
    Users,
    LockKeyhole,
    Smartphone,
    HeartHandshake
} from "lucide-react";

const FAQ_DATA = [
    {
        icon: ShieldCheck,
        question: "What is MeriSakhi AI?",
        answer:
            "MeriSakhi AI is an AI-assisted women's safety and smart mobility web application designed to support safer everyday journeys through emergency assistance, location awareness and trusted connections."
    },
    {
        icon: Smartphone,
        question: "Is MeriSakhi AI free to use?",
        answer:
            "MeriSakhi AI is currently being developed as an academic project. Its pricing and public availability have not been finalised."
    },
    {
        icon: ShieldCheck,
        question: "How does the SOS feature work?",
        answer:
            "The project includes an emergency SOS assistance feature. Its actual alert delivery, location-sharing and emergency-service integrations depend on the implemented backend functionality."
    },
    {
        icon: Users,
        question: "What is the Guardian Network?",
        answer:
            "The Guardian Network is designed to let users maintain a circle of trusted contacts. Its purpose is to support communication and journey awareness."
    },
    {
        icon: MapPin,
        question: "Does MeriSakhi AI track my live location?",
        answer:
            "The application is designed around location-awareness features. Location access should be controlled through user permissions, and live tracking availability depends on the implemented functionality."
    },
    {
        icon: LockKeyhole,
        question: "How is my personal information handled?",
        answer:
            "Privacy is an important design consideration. The application is under development, and its final data-handling practices and security measures must be reviewed before public deployment."
    },
    {
        icon: HeartHandshake,
        question: "Who is developing MeriSakhi AI?",
        answer:
            "MeriSakhi AI is being developed as a final-year B.Tech Computer Science and Engineering academic project by a student team."
    }
];

function FAQItem({ item, isOpen, onToggle }) {
    const Icon = item.icon;

    return (
        <div
            className={`border-b border-[#E8DDEB] transition-colors duration-300 ${
                isOpen ? "bg-[#FCF9FC]" : "bg-white"
            }`}
        >
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-5 text-left px-5 md:px-7 py-6"
            >
                <div className="flex items-center gap-4">

                    <div className="w-10 h-10 shrink-0 rounded-xl bg-[#F3E8EF] flex items-center justify-center">
                        <Icon size={19} className="text-[#A86F8C]" />
                    </div>

                    <h3 className={`text-sm md:text-base font-bold transition-colors duration-300 ${
                        isOpen ? "text-[#A86F8C]" : "text-[#302A35]"
                    }`}>
                        {item.question}
                    </h3>

                </div>

                <span className="shrink-0 w-8 h-8 rounded-full bg-[#F3E8EF] flex items-center justify-center text-[#A86F8C]">
                    {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                </span>

            </button>

            <div
                className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
            >
                <div className="overflow-hidden">
                    <p className="px-5 md:px-7 pb-6 pl-[76px] text-sm text-[#766D7C] leading-7">
                        {item.answer}
                    </p>
                </div>
            </div>

        </div>
    );
}

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="py-24 md:py-28 bg-white">

            <div className="max-w-7xl mx-auto px-6 md:px-10">

                {/* Heading */}
                <div className="text-center max-w-3xl mx-auto mb-14">

                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3E8EF] text-[#A86F8C] text-xs font-bold uppercase tracking-widest mb-6">
                        <HeartHandshake size={15} />
                        Here to Help
                    </span>

                    <h2
                        className="text-3xl md:text-5xl font-bold text-[#302A35] mb-5"
                        style={{ fontFamily: "Merriweather, serif" }}
                    >
                        Frequently Asked
                        <span className="text-[#A86F8C] italic">
                            {" "}Questions
                        </span>
                    </h2>

                    <p className="text-base md:text-lg text-[#766D7C] leading-8">
                        Everything you need to know about MeriSakhi AI
                        and the vision behind our project.
                    </p>

                </div>

                {/* FAQ List */}
                <div className="max-w-4xl mx-auto rounded-3xl border border-[#E8DDEB] overflow-hidden shadow-sm">

                    {FAQ_DATA.map((item, index) => (
                        <FAQItem
                            key={index}
                            item={item}
                            isOpen={openIndex === index}
                            onToggle={() =>
                                setOpenIndex(
                                    openIndex === index ? -1 : index
                                )
                            }
                        />
                    ))}

                </div>

                {/* Bottom Note */}
                <div className="mt-10 text-center">
                    <p className="text-sm text-[#766D7C]">
                        MeriSakhi AI is an academic project currently under development.
                    </p>
                </div>

            </div>

        </section>
    );
}