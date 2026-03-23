import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
export function Hero() {
    return /*#__PURE__*/ _jsxs("section", {
        id: "home",
        className: "relative min-h-screen flex items-center justify-center overflow-hidden",
        children: [
            /*#__PURE__*/ _jsxs("div", {
                className: "absolute inset-0 z-0",
                children: [
                    /*#__PURE__*/ _jsx("img", {
                        src: "https://images.unsplash.com/photo-1739561439496-f2d1be7503d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwZGlnaXRhbCUyMGFic3RyYWN0JTIwaG9sb2dyYW18ZW58MXx8fHwxNzczMTQ5Nzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                        alt: "AI Technology",
                        className: "w-full h-full object-cover"
                    }),
                    /*#__PURE__*/ _jsx("div", {
                        className: "absolute inset-0 bg-gradient-to-r from-blue-900/70 via-purple-900/60 to-blue-900/70"
                    })
                ]
            }),
            /*#__PURE__*/ _jsxs("div", {
                className: "absolute inset-0 z-0 overflow-hidden",
                children: [
                    /*#__PURE__*/ _jsx(motion.div, {
                        className: "absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-sm opacity-20",
                        animate: {
                            scale: [
                                1,
                                1.2,
                                1
                            ],
                            opacity: [
                                0.2,
                                0.3,
                                0.2
                            ]
                        },
                        transition: {
                            duration: 8,
                            repeat: Infinity,
                            ease: 'easeInOut'
                        }
                    }),
                    /*#__PURE__*/ _jsx(motion.div, {
                        className: "absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-sm opacity-20",
                        animate: {
                            scale: [
                                1,
                                1.3,
                                1
                            ],
                            opacity: [
                                0.15,
                                0.25,
                                0.15
                            ]
                        },
                        transition: {
                            duration: 10,
                            repeat: Infinity,
                            ease: 'easeInOut'
                        }
                    })
                ]
            }),
            /*#__PURE__*/ _jsx("div", {
                className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                children: /*#__PURE__*/ _jsxs(motion.div, {
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: 0.8
                    },
                    children: [
                        /*#__PURE__*/ _jsxs(motion.h1, {
                            className: "text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight",
                            initial: {
                                opacity: 0,
                                y: 30
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.8,
                                delay: 0.3
                            },
                            children: [
                                "Transform Your Business",
                                /*#__PURE__*/ _jsx("br", {}),
                                /*#__PURE__*/ _jsx("span", {
                                    className: "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
                                    children: "with AI Innovation"
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx(motion.p, {
                            className: "text-lg sm:text-xl text-gray-200 mb-10 max-w-3xl mx-auto",
                            initial: {
                                opacity: 0,
                                y: 30
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.8,
                                delay: 0.5
                            },
                            children: "CleverByte Technologies delivers cutting-edge artificial intelligence solutions that drive growth, automate processes, and unlock new possibilities for your organization."
                        }),
                        /*#__PURE__*/ _jsx(motion.div, {
                            className: "flex flex-col sm:flex-row items-center justify-center gap-4",
                            initial: {
                                opacity: 0,
                                y: 30
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.8,
                                delay: 0.7
                            },
                            children: /*#__PURE__*/ _jsx(Link, {
                                to: "/start-project",
                                children: /*#__PURE__*/ _jsxs("button", {
                                    className: "group px-8 py-4 bg-white text-gray-900 rounded-full font-semibold flex items-center gap-2 hover:shadow-2xl transition-all hover:scale-105",
                                    children: [
                                        "Start Your Project",
                                        /*#__PURE__*/ _jsx(ArrowRight, {
                                            className: "group-hover:translate-x-1 transition-transform",
                                            size: 20
                                        })
                                    ]
                                })
                            })
                        }),
                        /*#__PURE__*/ _jsx(motion.div, {
                            className: "mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto",
                            initial: {
                                opacity: 0,
                                y: 30
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.8,
                                delay: 0.9
                            },
                            children: [
                                {
                                    number: '500+',
                                    label: 'Projects Delivered'
                                },
                                {
                                    number: '98%',
                                    label: 'Client Satisfaction'
                                },
                                {
                                    number: '50+',
                                    label: 'AI Experts'
                                },
                                {
                                    number: '15+',
                                    label: 'Countries Served'
                                }
                            ].map((stat, index)=>/*#__PURE__*/ _jsx("div", {
                                    className: "text-center"
                                }, index))
                        })
                    ]
                })
            }),
            /*#__PURE__*/ _jsx(motion.div, {
                className: "absolute bottom-8 left-1/2 transform -translate-x-1/2",
                initial: {
                    opacity: 0,
                    y: -20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: 0.8,
                    delay: 1.2
                },
                children: /*#__PURE__*/ _jsx(motion.div, {
                    animate: {
                        y: [
                            0,
                            10,
                            0
                        ]
                    },
                    transition: {
                        duration: 2,
                        repeat: Infinity
                    },
                    className: "w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2",
                    children: /*#__PURE__*/ _jsx(motion.div, {
                        className: "w-1.5 h-1.5 bg-white rounded-full"
                    })
                })
            })
        ]
    });
}
