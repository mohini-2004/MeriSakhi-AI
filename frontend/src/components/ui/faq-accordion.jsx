import { useState } from "react";
import { motion } from "framer-motion";
import {
    Plus,
    Minus,
    Shield,
    MapPin,
    Bell,
    Lock,
    Users,
    Smartphone
} from "lucide-react";
import { Link } from "react-router-dom";

const items = [
    {
        id: "1",
        icon: Shield,
        title: "What is MeriSakhi AI?",
        content:
            "MeriSakhi AI is an AI-assisted women's safety and smart mobility platform designed to support safer everyday journeys through emergency assistance, location sharing, journey monitoring and a trusted guardian network."
    },
    {
        id: "2",
        icon: Bell,
        title: "What is the SOS Emergency feature?",
        content:
            "The SOS feature is designed to help users access emergency assistance quickly. Its actual alert delivery depends on the application's implemented backend services, device permissions and network connectivity."
    },
    {
        id: "3",
        icon: Users,
        title: "What is the Guardian Network?",
        content:
            "The Guardian Network is designed to let users build a trusted circle of family members or friends. These contacts can be used for safety coordination and location sharing when the relevant features are enabled."
    },
    {
        id: "4",
        icon: MapPin,
        title: "How does the Safety Map work?",
        content:
            "The Safety Map provides a map-based interface to support location awareness and safer mobility. Available map information and location features depend on device permissions and the services integrated into the platform."
    },
    {
        id: "5",
        icon: Lock,
        title: "Is my personal information safe?",
        content:
            "MeriSakhi AI is designed with user privacy in mind. Users should review the application's privacy information and grant location permissions only when they understand how the information will be used."
    },
    {
        id: "6",
        icon: Smartphone,
        title: "Is MeriSakhi AI available as a mobile app?",
        content:
            "MeriSakhi AI is currently being developed as a web-based project. A dedicated mobile application may be considered as a future enhancement."
    }
];

export default function MeriSakhiFAQ() {
    const [openItem, setOpenItem] = useState(null);

    const toggleItem = (id) => {
        setOpenItem((current) => current === id ? null : id);
    };

    return (
        <section className="py-16 md:py-24 bg-background">

            <div className="mx-auto max-w-3xl px-4 md:px-6">

                {/* Header */}
                <div className="text-center mb-12">

                    <div className="inline-flex items-center gap-2 bg-muted px-4 py-2 rounded-full mb-5">
                        <Shield
                            className="w-4 h-4 text-primary"
                            strokeWidth={2.5}
                        />

                        <span className="text-xs uppercase tracking-widest font-bold text-primary">
                            Your Safety Matters
                        </span>
                    </div>

                    <h2
                        className="text-3xl md:text-4xl font-bold text-foreground mb-4"
                        style={{ fontFamily: "Merriweather, serif" }}
                    >
                        Frequently Asked Questions
                    </h2>

                    <p
                        className="text-muted-foreground text-base max-w-lg mx-auto"
                        style={{ fontFamily: "Manrope, sans-serif" }}
                    >
                        Everything you need to know about MeriSakhi AI
                        and its approach to safer journeys.
                    </p>

                </div>

                {/* Accordion */}
                <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-custom">

                    {items.map(({ id, icon: Icon, title, content }, index) => {

                        const isOpen = openItem === id;
                        const isLast = index === items.length - 1;

                        return (
                            <div
                                key={id}
                                className={!isLast ? "border-b border-border" : ""}
                            >

                                {/* Question */}
                                <button
                                    type="button"
                                    onClick={() => toggleItem(id)}
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-answer-${id}`}
                                    className={`
                                        flex items-center justify-between w-full
                                        px-5 md:px-6 py-5 text-left
                                        cursor-pointer select-none
                                        transition-colors duration-300
                                        focus:outline-none focus-visible:ring-2 focus-visible:ring-primary
                                        ${isOpen
                                            ? "bg-muted"
                                            : "bg-transparent hover:bg-muted/60"
                                        }
                                    `}
                                >

                                    <div className="flex items-center gap-3.5">

                                        {/* Icon */}
                                        <div
                                            className={`
                                                w-9 h-9 rounded-xl flex items-center justify-center
                                                flex-shrink-0 transition-colors duration-300
                                                ${isOpen
                                                    ? "bg-primary text-primary-foreground"
                                                    : "bg-background text-primary border border-border"
                                                }
                                            `}
                                        >
                                            <Icon
                                                className="w-4 h-4"
                                                strokeWidth={2}
                                            />
                                        </div>

                                        {/* Question Text */}
                                        <span
                                            className={`text-sm md:text-base font-semibold transition-colors duration-300 ${
                                                isOpen
                                                    ? "text-primary"
                                                    : "text-foreground"
                                            }`}
                                            style={{ fontFamily: "Manrope, sans-serif" }}
                                        >
                                            {title}
                                        </span>

                                    </div>

                                    {/* Toggle Icon */}
                                    <div className="relative w-5 h-5 flex-shrink-0 ml-3">

                                        <Plus
                                            className={`absolute inset-0 text-muted-foreground transition-all duration-300 ${
                                                isOpen
                                                    ? "opacity-0 rotate-90"
                                                    : "opacity-100 rotate-0"
                                            }`}
                                        />

                                        <Minus
                                            className={`absolute inset-0 text-primary transition-all duration-300 ${
                                                isOpen
                                                    ? "opacity-100"
                                                    : "opacity-0"
                                            }`}
                                        />

                                    </div>

                                </button>

                                {/* Answer */}
                                <motion.div
                                    id={`faq-answer-${id}`}
                                    initial={false}
                                    animate={{
                                        height: isOpen ? "auto" : 0,
                                        opacity: isOpen ? 1 : 0
                                    }}
                                    transition={{
                                        duration: 0.35,
                                        ease: "easeInOut"
                                    }}
                                    style={{ overflow: "hidden" }}
                                >

                                    <div className="flex">

                                        <div className="w-1 bg-primary flex-shrink-0 ml-6 rounded-full my-3" />

                                        <p
                                            className="px-5 py-4 text-sm leading-relaxed text-muted-foreground"
                                            style={{ fontFamily: "Manrope, sans-serif" }}
                                        >
                                            {content}
                                        </p>

                                    </div>

                                </motion.div>

                            </div>
                        );
                    })}

                </div>

                {/* Footer Note */}
                <div className="text-center mt-8">

                    <p className="text-sm text-muted-foreground">
                        Need emergency assistance?
                    </p>

                    <Link
                        to="/sos"
                        className="inline-flex items-center gap-2 mt-2 text-primary font-semibold text-sm hover:underline underline-offset-4"
                    >
                        Explore Emergency SOS
                    </Link>

                </div>

            </div>

        </section>
    );
}