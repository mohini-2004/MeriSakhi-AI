import React from 'react';
import {
    ShieldCheck,
    Smartphone,
    MapPin,
    Users,
    Heart,
    Navigation
} from 'lucide-react';

export default function AppDownloadSection() {
    return (
        <section className="py-24 bg-gradient-to-br from-[#A86F8C] via-[#8B82B8] to-[#302A35] relative overflow-hidden">

            {/* Decorative Background */}
            <div className="absolute top-10 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#E8B9C9]/20 rounded-full blur-3xl" />

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <div>

                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 bg-white/10 mb-8">
                            <Smartphone size={16} className="text-white" />

                            <span className="text-xs font-bold text-white uppercase tracking-widest">
                                Your Safety Companion
                            </span>
                        </div>

                        <h2 className="font-headline text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6 leading-tight">
                            Meet MeriSakhi AI.
                            <br />
                            <span className="text-[#F7DCE7]">
                                Your Safety Partner.
                            </span>
                        </h2>

                        <p className="font-body text-lg text-white/80 leading-relaxed mb-8 max-w-lg">
                            A smarter way to travel with confidence.
                            Stay connected with your trusted guardians,
                            access emergency assistance and make every
                            journey feel safer.
                        </p>

                        {/* Feature Highlights */}
                        <div className="space-y-5 mb-10">

                            <div className="flex items-center gap-4">
                                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                                    <ShieldCheck className="text-white" size={22} />
                                </div>

                                <div>
                                    <h4 className="text-white font-semibold">
                                        Emergency Assistance
                                    </h4>
                                    <p className="text-white/65 text-sm">
                                        Quick access to safety support.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                                    <MapPin className="text-white" size={22} />
                                </div>

                                <div>
                                    <h4 className="text-white font-semibold">
                                        Location Sharing
                                    </h4>
                                    <p className="text-white/65 text-sm">
                                        Stay connected with trusted contacts.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                                    <Users className="text-white" size={22} />
                                </div>

                                <div>
                                    <h4 className="text-white font-semibold">
                                        Guardian Network
                                    </h4>
                                    <p className="text-white/65 text-sm">
                                        Build your personal safety circle.
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* Development Status */}
                        <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white/10 border border-white/20">

                            <span className="w-2.5 h-2.5 rounded-full bg-[#E8B9C9] animate-pulse" />

                            <span className="text-sm text-white font-medium">
                                Mobile experience coming soon
                            </span>

                        </div>

                    </div>

                    {/* Right Side - Phone Mockup */}
                    <div className="flex justify-center">

                        <div className="relative w-[280px]">

                            {/* Phone Frame */}
                            <div className="bg-[#211B26] rounded-[42px] p-3 shadow-2xl shadow-black/40 border border-white/20">

                                {/* Phone Screen */}
                                <div className="bg-[#FCF9FC] rounded-[30px] overflow-hidden">

                                    {/* Status Bar */}
                                    <div className="h-10 bg-[#302A35] flex items-center justify-between px-5">

                                        <span className="text-[10px] text-white font-semibold">
                                            9:41
                                        </span>

                                        <div className="flex gap-1.5">
                                            <div className="w-3.5 h-2 bg-white/70 rounded-sm" />
                                            <div className="w-3.5 h-2 bg-white/70 rounded-sm" />
                                            <div className="w-3.5 h-2 bg-white/70 rounded-sm" />
                                        </div>

                                    </div>

                                    {/* App Header */}
                                    <div className="px-5 pt-5 pb-4 bg-white border-b border-[#E8DDEB]">

                                        <div className="flex items-center gap-2">

                                            <div className="w-9 h-9 rounded-xl bg-[#A86F8C] flex items-center justify-center">
                                                <ShieldCheck size={21} className="text-white" />
                                            </div>

                                            <div>
                                                <h3 className="text-sm font-bold text-[#302A35]">
                                                    MeriSakhi <span className="text-[#A86F8C]">AI</span>
                                                </h3>

                                                <p className="text-[9px] text-gray-500">
                                                    Your Safety Companion
                                                </p>
                                            </div>

                                        </div>

                                    </div>

                                    {/* Welcome */}
                                    <div className="px-5 pt-5">

                                        <p className="text-xs text-[#8B82B8] font-semibold">
                                            WELCOME BACK!
                                        </p>

                                        <h3 className="text-lg font-bold text-[#302A35] mt-1">
                                            Stay Safe Today.
                                        </h3>

                                    </div>

                                    {/* Map Preview */}
                                    <div className="mx-4 mt-4 h-40 rounded-2xl bg-gradient-to-br from-[#E8DDEB] to-[#F7E5EC] relative overflow-hidden">

                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <Navigation size={42} className="text-[#A86F8C]/40" />
                                        </div>

                                        <div className="absolute top-7 left-10 w-3 h-3 bg-[#A86F8C] rounded-full animate-pulse" />

                                        <div className="absolute bottom-8 right-10 w-3 h-3 bg-[#8B82B8] rounded-full" />

                                        <div className="absolute bottom-3 left-3 bg-white/90 px-3 py-1.5 rounded-lg">
                                            <p className="text-[9px] font-semibold text-[#302A35]">
                                                Safety Map Preview
                                            </p>
                                        </div>

                                    </div>

                                    {/* SOS Button */}
                                    <div className="px-5 py-5 flex flex-col items-center gap-3">

                                        <div className="w-16 h-16 rounded-full bg-[#D9364F] shadow-lg shadow-red-500/30 flex items-center justify-center">
                                            <span className="text-white text-sm font-extrabold tracking-wider">
                                                SOS
                                            </span>
                                        </div>

                                        <p className="text-[10px] text-[#302A35]/60 text-center">
                                            Emergency Assistance
                                        </p>

                                    </div>

                                    {/* Bottom Navigation */}
                                    <div className="flex justify-around px-4 py-4 border-t border-[#E8DDEB] bg-white">

                                        {[Heart, MapPin, ShieldCheck, Users, Smartphone].map((Icon, index) => (

                                            <Icon
                                                key={index}
                                                size={17}
                                                className={index === 0 ? 'text-[#A86F8C]' : 'text-[#302A35]/35'}
                                            />

                                        ))}

                                    </div>

                                </div>

                            </div>

                            {/* Decorative Reflection */}
                            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[60%] h-8 bg-white/10 rounded-full blur-xl" />

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}