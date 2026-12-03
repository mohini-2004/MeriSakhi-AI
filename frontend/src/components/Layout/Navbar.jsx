import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import {
    Map as MapIcon,
    AlertTriangle,
    Users,
    Leaf,
    Newspaper,
    LayoutDashboard,
    Menu,
    X,
    Settings,
    LogOut,
    Flower,
    ShieldCheck,
    Heart
} from 'lucide-react';

import { ROUTES } from '../../utils/constants';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const { isAuthenticated, user, logout } = useAuth();

    const location = useLocation();

    const tabRefs = useRef({});

    const [position, setPosition] = useState({
        left: 0,
        width: 0,
        opacity: 0
    });


    // Navigation Links

    const navLinks = [
        {
            name: 'Dashboard',
            path: ROUTES.DASHBOARD,
            icon: LayoutDashboard
        },
        {
            name: 'Safety Map',
            path: ROUTES.MAP,
            icon: MapIcon
        },
        {
            name: 'SOS',
            path: ROUTES.SOS,
            icon: AlertTriangle
        },
        {
            name: 'Trusted Circle',
            path: ROUTES.GUARDIANS,
            icon: Users
        },
        {
            name: 'Wellness',
            path: ROUTES.WELLNESS,
            icon: Leaf
        },
        {
            name: 'News',
            path: ROUTES.NEWS,
            icon: Newspaper
        }
    ];


    // Scroll Effect

    useEffect(() => {

        const handleScroll = () => {
            setScrolled(window.scrollY > 12);
        };

        window.addEventListener('scroll', handleScroll, {
            passive: true
        });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };

    }, []);


    // Active Navigation Indicator

    useEffect(() => {

        const updateActivePosition = () => {

            const activeLink = navLinks.find(
                link => link.path === location.pathname
            );

            if (!activeLink) {
                setPosition(prev => ({
                    ...prev,
                    opacity: 0
                }));
                return;
            }

            const element = tabRefs.current[activeLink.path];

            if (element) {

                setPosition({
                    left: element.offsetLeft,
                    width: element.offsetWidth,
                    opacity: 1
                });

            }

        };

        const timer = setTimeout(updateActivePosition, 50);

        window.addEventListener('resize', updateActivePosition);

        return () => {
            clearTimeout(timer);
            window.removeEventListener('resize', updateActivePosition);
        };

    }, [location.pathname]);


    // Close Mobile Menu on Route Change

    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);


    // Logout Handler

    const handleLogout = () => {
        setIsMenuOpen(false);
        logout();
    };


    return (

        <nav
            className={`
                fixed top-0 left-0 w-full z-50
                h-[72px]
                px-4 sm:px-6 xl:px-10
                flex items-center justify-between
                transition-all duration-300
                ${
                    scrolled
                        ? 'bg-white/95 backdrop-blur-xl border-b border-[#E8DDEB] shadow-[0_4px_25px_rgba(168,111,140,0.10)]'
                        : 'bg-white border-b border-[#E8DDEB]/70'
                }
            `}
        >

            {/* =====================================
                LEFT: BRANDING
            ====================================== */}

            <Link
                to={ROUTES.HOME}
                className="flex items-center gap-3 group shrink-0"
                aria-label="MeriSakhi AI Home"
            >

                <div
                    className="
                        w-11 h-11
                        rounded-2xl
                        flex items-center justify-center
                        bg-gradient-to-br from-[#D49AB5] to-[#8B82B8]
                        shadow-[0_5px_15px_rgba(168,111,140,0.22)]
                        group-hover:scale-105
                        transition-all duration-300
                    "
                >

                    <Flower className="w-6 h-6 text-white" />

                </div>


                <div className="flex flex-col">

                    <span
                        className="
                            font-headline font-bold
                            text-lg sm:text-xl
                            tracking-tight
                            text-[#A86F8C]
                            leading-tight
                        "
                    >
                        MeriSakhi
                        <span className="text-[#8B82B8]"> AI</span>
                    </span>


                    <span
                        className="
                            text-[9px] sm:text-[10px]
                            text-[#756B7A]
                            font-label font-semibold
                            tracking-[0.12em]
                            uppercase
                        "
                    >
                        Your Safety, Our Priority
                    </span>

                </div>

            </Link>



            {/* =====================================
                CENTER: DESKTOP NAVIGATION
            ====================================== */}

            <ul
                className="
                    relative hidden xl:flex
                    items-center gap-0.5
                    rounded-full
                    border border-[#E8DDEB]
                    bg-[#F8F2F8]
                    p-1
                "
                onMouseLeave={() => {

                    const activeLink = navLinks.find(
                        link => link.path === location.pathname
                    );

                    const element = activeLink
                        ? tabRefs.current[activeLink.path]
                        : null;

                    if (element) {
                        setPosition({
                            left: element.offsetLeft,
                            width: element.offsetWidth,
                            opacity: 1
                        });
                    } else {
                        setPosition(prev => ({
                            ...prev,
                            opacity: 0
                        }));
                    }

                }}
            >

                {navLinks.map(link => (

                    <li
                        key={link.path}
                        ref={element => {
                            tabRefs.current[link.path] = element;
                        }}
                        onMouseEnter={() => {

                            const element = tabRefs.current[link.path];

                            if (!element) return;

                            setPosition({
                                left: element.offsetLeft,
                                width: element.offsetWidth,
                                opacity: 1
                            });

                        }}
                        className="relative z-10"
                    >

                        <NavLink
                            to={link.path}
                            className={({ isActive }) => `
                                relative z-10
                                flex items-center gap-1.5
                                px-3 py-2.5
                                rounded-full
                                text-[10px]
                                font-bold
                                uppercase
                                tracking-wide
                                whitespace-nowrap
                                transition-colors duration-200

                                ${
                                    isActive
                                        ? 'text-white'
                                        : 'text-[#756B7A] hover:text-[#A86F8C]'
                                }
                            `}
                        >

                            <link.icon className="w-3.5 h-3.5 shrink-0" />

                            {link.name}

                        </NavLink>

                    </li>

                ))}


                {/* Animated Active Pill */}

                <motion.li
                    animate={position}
                    transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 32
                    }}
                    className="
                        absolute z-0
                        h-[36px]
                        rounded-full
                        pointer-events-none
                    "
                    style={{
                        background: 'linear-gradient(135deg, #A86F8C, #8B82B8)',
                        top: '50%',
                        transform: 'translateY(-50%)'
                    }}
                />

            </ul>



            {/* =====================================
                RIGHT: DESKTOP ACTIONS
            ====================================== */}

            <div className="hidden xl:flex items-center gap-3">

                {isAuthenticated ? (

                    <>

                        {/* User Greeting */}

                        <div className="flex items-center gap-2 mr-1">

                            <div
                                className="
                                    w-9 h-9
                                    rounded-full
                                    flex items-center justify-center
                                    bg-gradient-to-br from-[#D49AB5] to-[#8B82B8]
                                    text-white
                                    font-bold text-sm
                                "
                            >
                                {user?.name
                                    ? user.name.charAt(0).toUpperCase()
                                    : 'U'
                                }
                            </div>

                            <div className="flex flex-col">

                                <span className="text-xs font-bold text-[#302A35]">
                                    {user?.name || 'Welcome'}
                                </span>

                                <span className="text-[10px] text-[#756B7A]">
                                    Stay Safe
                                </span>

                            </div>

                        </div>


                        {/* Settings */}

                        <Link
                            to={ROUTES.SETTINGS}
                            aria-label="Settings"
                            className="
                                p-2.5
                                rounded-xl
                                text-[#756B7A]
                                hover:text-[#A86F8C]
                                hover:bg-[#F8F2F8]
                                transition-all
                            "
                        >

                            <Settings className="w-5 h-5" />

                        </Link>


                        {/* Logout */}

                        <button
                            onClick={handleLogout}
                            className="
                                flex items-center gap-2
                                px-4 py-2.5
                                rounded-xl
                                text-xs font-bold
                                text-[#D9364F]
                                bg-[#FCE7EA]/60
                                hover:bg-[#FCE7EA]
                                transition-all duration-200
                            "
                        >

                            <LogOut className="w-4 h-4" />

                            Logout

                        </button>

                    </>

                ) : (

                    <>

                        <Link
                            to={ROUTES.LOGIN}
                            className="
                                px-5 py-2.5
                                rounded-xl
                                text-xs font-bold
                                text-[#A86F8C]
                                hover:bg-[#F8F2F8]
                                transition-all
                            "
                        >
                            Log in
                        </Link>


                        <Link
                            to={ROUTES.SIGNUP}
                            className="
                                flex items-center gap-2
                                px-5 py-2.5
                                rounded-xl
                                text-white
                                text-xs font-bold
                                bg-gradient-to-r from-[#A86F8C] to-[#8B82B8]
                                shadow-[0_4px_14px_rgba(168,111,140,0.22)]
                                hover:-translate-y-0.5
                                hover:shadow-[0_7px_18px_rgba(168,111,140,0.30)]
                                transition-all duration-200
                            "
                        >

                            <Heart className="w-4 h-4" />

                            Get Started

                        </Link>

                    </>

                )}

            </div>



            {/* =====================================
                MOBILE MENU BUTTON
            ====================================== */}

            <button
                type="button"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen(prev => !prev)}
                className="
                    xl:hidden
                    p-2.5
                    rounded-xl
                    text-[#A86F8C]
                    hover:bg-[#F8F2F8]
                    transition-all
                "
            >

                <AnimatePresence mode="wait">

                    {isMenuOpen ? (

                        <motion.div
                            key="close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                        >

                            <X className="w-6 h-6" />

                        </motion.div>

                    ) : (

                        <motion.div
                            key="menu"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                        >

                            <Menu className="w-6 h-6" />

                        </motion.div>

                    )}

                </AnimatePresence>

            </button>



            {/* =====================================
                MOBILE NAVIGATION MENU
            ====================================== */}

            <AnimatePresence>

                {isMenuOpen && (

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: -10
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        exit={{
                            opacity: 0,
                            y: -10
                        }}
                        transition={{
                            duration: 0.2
                        }}
                        className="
                            absolute
                            top-[72px]
                            left-0
                            w-full
                            xl:hidden
                            bg-white/95
                            backdrop-blur-xl
                            border-b border-[#E8DDEB]
                            shadow-[0_12px_30px_rgba(75,50,75,0.10)]
                            p-5
                            max-h-[calc(100vh-72px)]
                            overflow-y-auto
                        "
                    >

                        {/* Mobile Welcome */}

                        <div className="mb-5 p-4 rounded-2xl bg-gradient-to-r from-[#F8F2F8] to-[#F5EDF7]">

                            <div className="flex items-center gap-3">

                                <div className="
                                    w-10 h-10 rounded-xl
                                    flex items-center justify-center
                                    bg-gradient-to-br from-[#D49AB5] to-[#8B82B8]
                                ">

                                    <ShieldCheck className="w-5 h-5 text-white" />

                                </div>

                                <div>

                                    <p className="font-bold text-sm text-[#302A35]">
                                        Welcome to MeriSakhi AI
                                    </p>

                                    <p className="text-xs text-[#756B7A]">
                                        Your safety companion
                                    </p>

                                </div>

                            </div>

                        </div>



                        {/* Mobile Links */}

                        <div className="flex flex-col gap-2">

                            {navLinks.map(link => (

                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    className={({ isActive }) => `
                                        flex items-center gap-4
                                        px-4 py-3.5
                                        rounded-xl
                                        text-sm font-semibold
                                        transition-all duration-200

                                        ${
                                            isActive
                                                ? 'bg-gradient-to-r from-[#A86F8C] to-[#8B82B8] text-white shadow-md'
                                                : 'text-[#756B7A] hover:bg-[#F8F2F8] hover:text-[#A86F8C]'
                                        }
                                    `}
                                >

                                    <link.icon className="w-5 h-5" />

                                    {link.name}

                                </NavLink>

                            ))}

                        </div>



                        {/* Mobile Authentication Actions */}

                        <div className="mt-5 pt-5 border-t border-[#E8DDEB]">

                            {isAuthenticated ? (

                                <>

                                    <Link
                                        to={ROUTES.SETTINGS}
                                        className="
                                            flex items-center gap-3
                                            px-4 py-3
                                            rounded-xl
                                            text-[#756B7A]
                                            hover:bg-[#F8F2F8]
                                            font-semibold text-sm
                                        "
                                    >

                                        <Settings className="w-5 h-5" />

                                        Settings

                                    </Link>


                                    <button
                                        onClick={handleLogout}
                                        className="
                                            w-full
                                            flex items-center gap-3
                                            px-4 py-3
                                            rounded-xl
                                            text-[#D9364F]
                                            hover:bg-[#FCE7EA]
                                            font-semibold text-sm
                                            transition-all
                                        "
                                    >

                                        <LogOut className="w-5 h-5" />

                                        Logout

                                    </button>

                                </>

                            ) : (

                                <div className="flex flex-col gap-3">

                                    <Link
                                        to={ROUTES.LOGIN}
                                        className="
                                            w-full
                                            py-3.5
                                            text-center
                                            rounded-xl
                                            border border-[#E8DDEB]
                                            text-[#A86F8C]
                                            font-bold text-sm
                                            hover:bg-[#F8F2F8]
                                            transition-all
                                        "
                                    >

                                        Log in

                                    </Link>


                                    <Link
                                        to={ROUTES.SIGNUP}
                                        className="
                                            w-full
                                            py-3.5
                                            text-center
                                            rounded-xl
                                            text-white
                                            font-bold text-sm
                                            bg-gradient-to-r from-[#A86F8C] to-[#8B82B8]
                                            shadow-md
                                            transition-all
                                        "
                                    >

                                        Get Started Free

                                    </Link>

                                </div>

                            )}

                        </div>



                        {/* Footer */}

                        <div className="mt-5 text-center">

                            <p className="text-[10px] text-[#A89AAA] font-medium tracking-wide">

                                Made with care for your safety

                                <Heart className="inline w-3 h-3 mx-1 text-[#D49AB5]" />

                            </p>

                        </div>

                    </motion.div>

                )}

            </AnimatePresence>

        </nav>

    );

}