import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'motion/react';
import { Target, Users, Award, TrendingUp } from 'lucide-react';
import { Link } from 'react-router';
export function About() {
    const features = [
        {
            icon: Target,
            title: 'Precision Solutions',
            description: 'Tailored AI strategies that align perfectly with your business objectives.'
        },
        {
            icon: Users,
            title: 'Expert Team',
            description: 'Industry-leading AI specialists with decades of combined experience.'
        },
        {
            icon: Award,
            title: 'Proven Results',
            description: 'Track record of delivering measurable ROI and business transformation.'
        },
        {
            icon: TrendingUp,
            title: 'Scalable Growth',
            description: 'Future-proof solutions that grow and evolve with your business needs.'
        }
    ];
    return /*#__PURE__*/ _jsx("section", {
        id: "about",
        className: "py-20 bg-gray-900",
        children: /*#__PURE__*/ _jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: /*#__PURE__*/ _jsxs("div", {
                className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
                children: [
                    /*#__PURE__*/ _jsxs(motion.div, {
                        className: "relative",
                        initial: {
                            opacity: 0,
                            x: -50
                        },
                        whileInView: {
                            opacity: 1,
                            x: 0
                        },
                        viewport: {
                            once: true
                        },
                        transition: {
                            duration: 0.8
                        },
                        children: [
                            /*#__PURE__*/ _jsxs("div", {
                                className: "relative rounded-2xl overflow-hidden shadow-2xl shadow-black/40",
                                children: [
                                    /*#__PURE__*/ _jsx("img", {
                                        src: "https://images.unsplash.com/photo-1601509876296-aba16d4c10a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3MzEyMTU1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                                        alt: "Team Collaboration",
                                        className: "w-full h-[500px] object-cover"
                                    }),
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx(motion.div, {
                                className: "absolute -bottom-6 -right-6 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl shadow-black/40 p-6 max-w-xs",
                                initial: {
                                    opacity: 0,
                                    scale: 0.8
                                },
                                whileInView: {
                                    opacity: 1,
                                    scale: 1
                                },
                                viewport: {
                                    once: true
                                },
                                transition: {
                                    duration: 0.6,
                                    delay: 0.4
                                },
                                children: /*#__PURE__*/ _jsxs("div", {
                                    className: "flex items-center gap-4",
                                    children: [
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center",
                                            children: /*#__PURE__*/ _jsx(Award, {
                                                className: "text-white",
                                                size: 24
                                            })
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "text-2xl font-bold text-white",
                                                    children: "10+"
                                                }),
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "text-sm text-gray-400",
                                                    children: "Years of Excellence"
                                                })
                                            ]
                                        })
                                    ]
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsxs(motion.div, {
                        initial: {
                            opacity: 0,
                            x: 50
                        },
                        whileInView: {
                            opacity: 1,
                            x: 0
                        },
                        viewport: {
                            once: true
                        },
                        transition: {
                            duration: 0.8
                        },
                        children: [
                            /*#__PURE__*/ _jsxs("h2", {
                                className: "text-4xl sm:text-5xl font-bold mb-6 text-white",
                                children: [
                                    "Why Choose",
                                    ' ',
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
                                        children: "CleverByte"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                className: "text-lg text-gray-400 mb-8 leading-relaxed",
                                children: "We are pioneers in artificial intelligence and machine learning, dedicated to helping businesses harness the power of AI to achieve unprecedented growth and efficiency. Our mission is to make advanced AI technology accessible and actionable for organizations of all sizes."
                            }),
                            /*#__PURE__*/ _jsx("div", {
                                className: "space-y-6",
                                children: features.map((feature, index)=>/*#__PURE__*/ _jsxs(motion.div, {
                                        className: "flex gap-4 items-start",
                                        initial: {
                                            opacity: 0,
                                            x: 50
                                        },
                                        whileInView: {
                                            opacity: 1,
                                            x: 0
                                        },
                                        viewport: {
                                            once: true
                                        },
                                        transition: {
                                            duration: 0.6,
                                            delay: index * 0.1
                                        },
                                        children: [
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center",
                                                children: /*#__PURE__*/ _jsx(feature.icon, {
                                                    className: "text-white",
                                                    size: 24
                                                })
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                children: [
                                                    /*#__PURE__*/ _jsx("h3", {
                                                        className: "text-xl font-bold mb-2 text-white",
                                                        children: feature.title
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        className: "text-gray-400",
                                                        children: feature.description
                                                    })
                                                ]
                                            })
                                        ]
                                    }, index))
                            }),
                            /*#__PURE__*/ _jsx(Link, {
                                to: "/about",
                                children: /*#__PURE__*/ _jsx(motion.button, {
                                    className: "mt-8 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-shadow",
                                    whileHover: {
                                        scale: 1.05
                                    },
                                    whileTap: {
                                        scale: 0.95
                                    },
                                    children: "Learn More About Us"
                                })
                            })
                        ]
                    })
                ]
            })
        })
    });
}
