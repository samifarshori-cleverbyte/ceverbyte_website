import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router';
import logo from '../../assets/d14d97922874dcc93915c579160f3dad3c54e05d.png';
export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    useEffect(()=>{
        const handleScroll = ()=>{
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return ()=>window.removeEventListener('scroll', handleScroll);
    }, []);
    const navItems = [
        {
            label: 'Home',
            href: '/'
        },
        {
            label: 'Services',
            href: '/services'
        },
        {
            label: 'About',
            href: '/about'
        },
        {
            label: 'Projects',
            href: '/projects'
        },
        {
            label: 'Case Studies',
            href: '/case-studies'
        },
        {
            label: 'Blog',
            href: '/blog'
        },
        {
            label: 'Contact',
            href: '/contact'
        }
    ];
    return /*#__PURE__*/ _jsx("header", {
        className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/95 backdrop-blur-md shadow-md shadow-black/20 py-4' : 'bg-transparent py-6'}`,
        children: /*#__PURE__*/ _jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ _jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ _jsx(motion.div, {
                            initial: {
                                opacity: 0,
                                x: -20
                            },
                            animate: {
                                opacity: 1,
                                x: 0
                            },
                            transition: {
                                duration: 0.5
                            },
                            children: /*#__PURE__*/ _jsx(Link, {
                                to: "/",
                                className: "block",
                                children: /*#__PURE__*/ _jsx("img", {
                                    src: logo,
                                    alt: "CleverByte Technologies",
                                    className: "h-8 sm:h-10 w-auto"
                                })
                            })
                        }),
                        /*#__PURE__*/ _jsxs("nav", {
                            className: "hidden md:flex items-center space-x-8",
                            children: [
                                navItems.map((item, index)=>/*#__PURE__*/ _jsx(motion.div, {
                                        initial: {
                                            opacity: 0,
                                            y: -20
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        transition: {
                                            duration: 0.5,
                                            delay: index * 0.1
                                        },
                                        children: /*#__PURE__*/ _jsx(Link, {
                                            to: item.href,
                                            className: `text-sm font-medium transition-colors hover:text-cyan-400 ${location.pathname === item.href ? 'text-cyan-400' : 'text-gray-300'}`,
                                            children: item.label
                                        })
                                    }, item.href)),
                                /*#__PURE__*/ _jsx(motion.button, {
                                    className: "px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full hover:shadow-lg hover:shadow-blue-500/50 transition-shadow",
                                    initial: {
                                        opacity: 0,
                                        y: -20
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    transition: {
                                        duration: 0.5,
                                        delay: 0.6
                                    },
                                    children: /*#__PURE__*/ _jsx(Link, {
                                        to: "/start-project",
                                        children: "Get Started"
                                    })
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("button", {
                            onClick: ()=>setIsMobileMenuOpen(!isMobileMenuOpen),
                            className: "md:hidden p-2 text-white",
                            children: isMobileMenuOpen ? /*#__PURE__*/ _jsx(X, {
                                size: 24
                            }) : /*#__PURE__*/ _jsx(Menu, {
                                size: 24
                            })
                        })
                    ]
                }),
                /*#__PURE__*/ _jsx(AnimatePresence, {
                    children: isMobileMenuOpen && /*#__PURE__*/ _jsxs(motion.nav, {
                        initial: {
                            opacity: 0,
                            height: 0
                        },
                        animate: {
                            opacity: 1,
                            height: 'auto'
                        },
                        exit: {
                            opacity: 0,
                            height: 0
                        },
                        className: "md:hidden mt-4 pb-4",
                        children: [
                            navItems.map((item)=>/*#__PURE__*/ _jsx(Link, {
                                    to: item.href,
                                    onClick: ()=>setIsMobileMenuOpen(false),
                                    className: `block py-2 text-sm font-medium transition-colors hover:text-cyan-400 ${location.pathname === item.href ? 'text-cyan-400' : 'text-gray-300'}`,
                                    children: item.label
                                }, item.href)),
                            /*#__PURE__*/ _jsx(Link, {
                                to: "/start-project",
                                className: "mt-4 w-full block",
                                children: /*#__PURE__*/ _jsx("button", {
                                    className: "w-full px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full",
                                    children: "Get Started"
                                })
                            })
                        ]
                    })
                })
            ]
        })
    });
}
