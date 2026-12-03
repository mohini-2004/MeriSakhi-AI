import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES, API_BASE_URL } from '../utils/constants';
import {
    ShieldCheck,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    MapPin,
    Heart,
    Users
} from 'lucide-react';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000);

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/auth/login`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email: email.trim(),
                        password
                    }),
                    signal: controller.signal
                }
            );

            const data = await response.json();

            if (data.success) {
                localStorage.setItem('authToken', data.accessToken);

                if (data.refreshToken) {
                    localStorage.setItem('refreshToken', data.refreshToken);
                }

                if (data.user) {
                    localStorage.setItem('user', JSON.stringify(data.user));
                }

                navigate(ROUTES.DASHBOARD);
            } else if (data.requiresVerification) {
                setError('Please verify your email before logging in.');
            } else {
                setError(data.message || 'Login failed. Please try again.');
            }

        } catch (err) {
            console.error('[Login] Error:', err);

            if (err.name === 'AbortError') {
                setError('Server is taking too long to respond. Please try again.');
            } else {
                setError('Unable to connect to the server. Please try again.');
            }
        } finally {
            clearTimeout(timeoutId);
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#FCF9FC] flex items-center justify-center p-4 md:p-8">

            <div className="w-full max-w-6xl min-h-[680px] bg-white rounded-[32px] overflow-hidden shadow-xl shadow-[#A86F8C]/10 border border-[#E8DDEB] grid grid-cols-1 lg:grid-cols-2">

                {/* LEFT: LOGIN FORM */}

                <section className="flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-16">

                    <Link to="/" className="flex items-center gap-3 mb-12 w-fit">
                        <div className="w-11 h-11 rounded-2xl bg-[#F3E8EF] flex items-center justify-center">
                            <ShieldCheck className="text-[#A86F8C]" size={25} />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-[#302A35]">
                                MeriSakhi AI
                            </h1>
                            <p className="text-[10px] uppercase tracking-[2px] text-[#A86F8C] font-semibold">
                                Safety & Smart Mobility
                            </p>
                        </div>
                    </Link>

                    <div className="max-w-md w-full mx-auto">

                        <div className="mb-9">
                            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A86F8C]">
                                Welcome Back
                            </span>

                            <h2
                                className="text-3xl sm:text-4xl font-bold text-[#302A35] mt-3 mb-3"
                                style={{ fontFamily: 'Merriweather, serif' }}
                            >
                                Your journey continues here.
                            </h2>

                            <p className="text-[#766D7C] text-sm leading-7">
                                Sign in to access your personal safety dashboard
                                and stay connected with your trusted circle.
                            </p>
                        </div>

                        {/* ERROR MESSAGE */}

                        {error && (
                            <div
                                role="alert"
                                className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm"
                            >
                                {error}
                            </div>
                        )}

                        {/* LOGIN FORM */}

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-semibold text-[#302A35] mb-2"
                                >
                                    Email Address
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A89BAE]"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        autoComplete="email"
                                        className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#E8DDEB] bg-[#FCF9FC] text-[#302A35] text-sm outline-none focus:ring-2 focus:ring-[#A86F8C]/20 focus:border-[#A86F8C] transition-all"
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label
                                        htmlFor="password"
                                        className="text-sm font-semibold text-[#302A35]"
                                    >
                                        Password
                                    </label>
                                </div>

                                <div className="relative">
                                    <LockKeyhole
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A89BAE]"
                                    />

                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        autoComplete="current-password"
                                        className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-[#E8DDEB] bg-[#FCF9FC] text-[#302A35] text-sm outline-none focus:ring-2 focus:ring-[#A86F8C]/20 focus:border-[#A86F8C] transition-all"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A89BAE] hover:text-[#A86F8C]"
                                    >
                                        {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-[#A86F8C] hover:bg-[#925B78] text-white font-semibold text-sm shadow-lg shadow-[#A86F8C]/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Signing In...' : 'Sign In'}

                                {!isLoading && <ArrowRight size={18} />}
                            </button>

                        </form>

                        <div className="mt-8 text-center text-sm text-[#766D7C]">
                            Don't have an account?{' '}

                            <Link
                                to={ROUTES.SIGNUP}
                                className="font-bold text-[#A86F8C] hover:underline"
                            >
                                Create Account
                            </Link>
                        </div>

                        <div className="mt-10 flex justify-center">
                            <Link
                                to="/"
                                className="text-xs text-[#A89BAE] hover:text-[#A86F8C] transition-colors"
                            >
                                ← Back to Home
                            </Link>
                        </div>

                    </div>
                </section>

                {/* RIGHT: BRANDING PANEL */}

                <section className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-[#A86F8C] via-[#967AAB] to-[#746D9D] p-12 flex-col justify-between">

                    <div className="absolute w-96 h-96 rounded-full border border-white/10 -top-32 -right-32" />
                    <div className="absolute w-80 h-80 rounded-full border border-white/10 -bottom-24 -left-24" />

                    <div className="relative z-10">

                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 text-white text-xs font-semibold tracking-wide">
                            <Heart size={14} />
                            YOUR SAFETY MATTERS
                        </span>

                        <h2
                            className="text-4xl xl:text-5xl font-bold text-white leading-tight mt-10"
                            style={{ fontFamily: 'Merriweather, serif' }}
                        >
                            Every journey
                            <br />
                            deserves to feel
                            <br />
                            <span className="italic text-[#F8DDE9]">
                                safer.
                            </span>
                        </h2>

                        <p className="text-white/80 text-base leading-8 mt-6 max-w-md">
                            MeriSakhi AI brings safety awareness, emergency
                            assistance and trusted connections together
                            to support women's everyday mobility.
                        </p>

                    </div>

                    {/* FEATURE CARDS */}

                    <div className="relative z-10 space-y-4">

                        <div className="flex items-center gap-4 p-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md">
                            <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
                                <MapPin className="text-white" size={23} />
                            </div>

                            <div>
                                <h3 className="text-white font-semibold text-sm">
                                    Location Awareness
                                </h3>
                                <p className="text-white/70 text-xs mt-1">
                                    Stay informed during your journeys.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md">
                            <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
                                <ShieldCheck className="text-white" size={23} />
                            </div>

                            <div>
                                <h3 className="text-white font-semibold text-sm">
                                    Emergency Assistance
                                </h3>
                                <p className="text-white/70 text-xs mt-1">
                                    Designed with safety in mind.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md">
                            <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
                                <Users className="text-white" size={23} />
                            </div>

                            <div>
                                <h3 className="text-white font-semibold text-sm">
                                    Trusted Connections
                                </h3>
                                <p className="text-white/70 text-xs mt-1">
                                    Keep your trusted circle close.
                                </p>
                            </div>
                        </div>

                    </div>

                    <p className="relative z-10 text-xs text-white/60 mt-8">
                        MeriSakhi AI · An Academic Project
                    </p>

                </section>

            </div>
        </main>
    );
}