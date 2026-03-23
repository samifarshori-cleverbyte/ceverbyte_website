import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'motion/react';
import { Brain, Database, Bot, LineChart, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router';
import { useGetServicesQuery } from '../api/apiSlice';
export function Services() {
    const { data: servicesData } = useGetServicesQuery();
    const iconMap = {
        Brain,
        Bot,
        Database,
        LineChart,
        Shield,
        Zap
    };
    const resolveIcon = (value)=>typeof value === 'string' ? iconMap[value] : value || Brain;
    const fallbackServices = [
        {
            icon: 'Brain',
            title: 'Machine Learning',
            description: 'Advanced ML models that learn from your data to make intelligent predictions and automate decision-making processes.',
            color: 'from-blue-500 to-cyan-500'
        },
        {
            icon: 'Bot',
            title: 'AI Chatbots',
            description: 'Intelligent conversational agents that enhance customer engagement and provide 24/7 automated support.',
            color: 'from-purple-500 to-pink-500'
        },
        {
            icon: 'Database',
            title: 'Data Analytics',
            description: 'Transform raw data into actionable insights with our advanced analytics and visualization solutions.',
            color: 'from-green-500 to-emerald-500'
        },
        {
            icon: 'LineChart',
            title: 'Predictive Analytics',
            description: 'Forecast trends and behaviors with precision using state-of-the-art predictive modeling techniques.',
            color: 'from-orange-500 to-red-500'
        },
        {
            icon: 'Shield',
            title: 'AI Security',
            description: 'Protect your systems with AI-powered threat detection and automated security response mechanisms.',
            color: 'from-indigo-500 to-blue-500'
        },
        {
            icon: 'Zap',
            title: 'Process Automation',
            description: 'Streamline operations and reduce costs with intelligent automation of repetitive business processes.',
            color: 'from-yellow-500 to-orange-500'
        }
    ];
    const services = servicesData && servicesData.length ? servicesData : fallbackServices;
    return /*#__PURE__*/ _jsx("section", {
        id: "services",
        className: "py-20 bg-gray-950",
        children: /*#__PURE__*/ _jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ _jsxs(motion.div, {
                    className: "text-center mb-16",
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: true
                    },
                    transition: {
                        duration: 0.6
                    },
                    children: [
                        /*#__PURE__*/ _jsxs("h2", {
                            className: "text-4xl sm:text-5xl font-bold mb-4",
                            children: [
                                "Our ",
                                /*#__PURE__*/ _jsx("span", {
                                    className: "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
                                    children: "AI Services"
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("p", {
                            className: "text-xl text-gray-400 max-w-3xl mx-auto",
                            children: "Comprehensive AI solutions tailored to meet your business needs and drive innovation"
                        })
                    ]
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
                        children: services.map((service, index)=>{
                            const Icon = resolveIcon(service.icon);
                            return /*#__PURE__*/ _jsxs(motion.div, {
                            className: "group relative bg-gray-900 rounded-2xl p-8 shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 overflow-hidden border border-gray-800",
                            initial: {
                                opacity: 0,
                                y: 30
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: true
                            },
                            transition: {
                                duration: 0.6,
                                delay: index * 0.1
                            },
                            whileHover: {
                                y: -8
                            },
                            children: [
                                /*#__PURE__*/ _jsx("div", {
                                    className: `absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`
                                }),
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "relative z-10",
                                    children: [
                                        /*#__PURE__*/ _jsx("div", {
                                            className: `inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.color} mb-6`,
                                            children: /*#__PURE__*/ _jsx(Icon, {
                                                className: "text-white",
                                                size: 32
                                            })
                                        }),
                                        /*#__PURE__*/ _jsx("h3", {
                                            className: "text-2xl font-bold mb-4 text-white group-hover:text-cyan-400 transition-colors",
                                            children: service.title
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-gray-400 leading-relaxed",
                                            children: service.description
                                        }),
                                        /*#__PURE__*/ _jsxs(Link, {
                                            to: "/services",
                                            className: "mt-6 text-blue-400 font-semibold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity",
                                            children: [
                                                "Learn More",
                                                /*#__PURE__*/ _jsx("svg", {
                                                    className: "w-4 h-4 group-hover:translate-x-1 transition-transform",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    children: /*#__PURE__*/ _jsx("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: 2,
                                                        d: "M9 5l7 7-7 7"
                                                    })
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }, index);
                        })
                }),
                /*#__PURE__*/ _jsxs(motion.div, {
                    className: "mt-16 text-center",
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: true
                    },
                    transition: {
                        duration: 0.6,
                        delay: 0.6
                    },
                    children: [
                        /*#__PURE__*/ _jsx("p", {
                            className: "text-gray-400 mb-6",
                            children: "Can't find what you're looking for? We offer custom AI solutions."
                        }),
                        /*#__PURE__*/ _jsx(Link, {
                            to: "/contact",
                            children: /*#__PURE__*/ _jsx("button", {
                                className: "px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-shadow",
                                children: "Request Custom Solution"
                            })
                        })
                    ]
                })
            ]
        })
    });
}
