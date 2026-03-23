import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { Brain, Database, Bot, LineChart, Shield, Zap, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { useGetServicesQuery } from '../api/apiSlice';
export function ServicesPage() {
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
            color: 'from-blue-500 to-cyan-500',
            features: [
                'Predictive Modeling',
                'Neural Networks',
                'Deep Learning',
                'Computer Vision'
            ]
        },
        {
            icon: 'Bot',
            title: 'AI Chatbots & Virtual Assistants',
            description: 'Intelligent conversational agents that enhance customer engagement and provide 24/7 automated support.',
            color: 'from-purple-500 to-pink-500',
            features: [
                'Natural Language Processing',
                '24/7 Support',
                'Multi-Channel Integration',
                'Sentiment Analysis'
            ]
        },
        {
            icon: 'Database',
            title: 'Data Analytics & Intelligence',
            description: 'Transform raw data into actionable insights with our advanced analytics and visualization solutions.',
            color: 'from-green-500 to-emerald-500',
            features: [
                'Big Data Processing',
                'Real-time Analytics',
                'Data Visualization',
                'Business Intelligence'
            ]
        },
        {
            icon: 'LineChart',
            title: 'Predictive Analytics',
            description: 'Forecast trends and behaviors with precision using state-of-the-art predictive modeling techniques.',
            color: 'from-orange-500 to-red-500',
            features: [
                'Demand Forecasting',
                'Risk Assessment',
                'Customer Behavior',
                'Trend Analysis'
            ]
        },
        {
            icon: 'Shield',
            title: 'AI Security & Fraud Detection',
            description: 'Protect your systems with AI-powered threat detection and automated security response mechanisms.',
            color: 'from-indigo-500 to-blue-500',
            features: [
                'Threat Detection',
                'Fraud Prevention',
                'Anomaly Detection',
                'Security Automation'
            ]
        },
        {
            icon: 'Zap',
            title: 'Process Automation',
            description: 'Streamline operations and reduce costs with intelligent automation of repetitive business processes.',
            color: 'from-yellow-500 to-orange-500',
            features: [
                'RPA Integration',
                'Workflow Automation',
                'Document Processing',
                'Task Optimization'
            ]
        }
    ];
    const services = servicesData && servicesData.length ? servicesData : fallbackServices;
    const industries = [
        {
            name: 'Healthcare',
            icon: '🏥'
        },
        {
            name: 'Finance',
            icon: '💰'
        },
        {
            name: 'Retail',
            icon: '🛍️'
        },
        {
            name: 'Manufacturing',
            icon: '🏭'
        },
        {
            name: 'Education',
            icon: '🎓'
        },
        {
            name: 'Transportation',
            icon: '🚚'
        }
    ];
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen bg-gray-950",
        children: [
            /*#__PURE__*/ _jsx(Header, {}),
            /*#__PURE__*/ _jsxs("main", {
                children: [
                    /*#__PURE__*/ _jsxs("section", {
                        className: "relative pt-32 pb-20 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 text-white overflow-hidden",
                        children: [
                            /*#__PURE__*/ _jsx("div", {
                                className: "absolute inset-0 opacity-10",
                                children: /*#__PURE__*/ _jsx("div", {
                                    className: "absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)]"
                                })
                            }),
                            /*#__PURE__*/ _jsx("div", {
                                className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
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
                                        /*#__PURE__*/ _jsxs("h1", {
                                            className: "text-5xl sm:text-6xl font-bold mb-6",
                                            children: [
                                                "Our ",
                                                /*#__PURE__*/ _jsx("span", {
                                                    className: "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
                                                    children: "AI Services"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-xl text-gray-200 max-w-3xl mx-auto mb-8",
                                            children: "Comprehensive AI solutions tailored to transform your business operations and drive innovation"
                                        })
                                    ]
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("section", {
                        className: "py-20 bg-gray-900",
                        children: /*#__PURE__*/ _jsx("div", {
                            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                            children: /*#__PURE__*/ _jsx("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
                                children: services.map((service, index)=>{
                                    const Icon = resolveIcon(service.icon);
                                    return /*#__PURE__*/ _jsxs(motion.div, {
                                        className: "group bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300",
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
                                                className: "text-gray-400 leading-relaxed mb-6",
                                                children: service.description
                                            }),
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "space-y-2 mb-6",
                                                children: service.features.map((feature, idx)=>/*#__PURE__*/ _jsxs("div", {
                                                        className: "flex items-center gap-2 text-sm text-gray-300",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(CheckCircle, {
                                                                size: 16,
                                                                className: "text-green-400 flex-shrink-0"
                                                            }),
                                                            /*#__PURE__*/ _jsx("span", {
                                                                children: feature
                                                            })
                                                        ]
                                                    }, idx))
                                            }),
                                            /*#__PURE__*/ _jsxs("button", {
                                                className: "text-blue-400 font-semibold flex items-center gap-2 group/btn",
                                                children: [
                                                    "Learn More",
                                                    /*#__PURE__*/ _jsx(ArrowRight, {
                                                        className: "group-hover/btn:translate-x-1 transition-transform",
                                                        size: 16
                                                    })
                                                ]
                                            })
                                        ]
                                    }, index);
                                    })
                            })
                        })
                    }),
                    /*#__PURE__*/ _jsx("section", {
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
                                            className: "text-4xl font-bold mb-4 text-white",
                                            children: [
                                                "Industries We ",
                                                /*#__PURE__*/ _jsx("span", {
                                                    className: "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
                                                    children: "Serve"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-xl text-gray-400 max-w-3xl mx-auto",
                                            children: "Delivering specialized AI solutions across diverse sectors"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsx("div", {
                                    className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6",
                                    children: industries.map((industry, index)=>/*#__PURE__*/ _jsxs(motion.div, {
                                            className: "bg-gray-800 border border-gray-700 rounded-xl p-6 text-center hover:bg-gray-700 transition-colors cursor-pointer",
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
                                                delay: index * 0.1
                                            },
                                            whileHover: {
                                                scale: 1.05
                                            },
                                            children: [
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "text-4xl mb-3",
                                                    children: industry.icon
                                                }),
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "font-semibold text-gray-200",
                                                    children: industry.name
                                                })
                                            ]
                                        }, index))
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ _jsx("section", {
                        className: "py-20 bg-gradient-to-r from-blue-600 to-cyan-500",
                        children: /*#__PURE__*/ _jsx("div", {
                            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                            children: /*#__PURE__*/ _jsxs(motion.div, {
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
                                    duration: 0.8
                                },
                                children: [
                                    /*#__PURE__*/ _jsx("h2", {
                                        className: "text-4xl font-bold text-white mb-6",
                                        children: "Ready to Transform Your Business?"
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "text-xl text-white/90 mb-8 max-w-2xl mx-auto",
                                        children: "Let's discuss how our AI solutions can drive your business forward"
                                    }),
                                    /*#__PURE__*/ _jsxs(Link, {
                                        to: "/start-project",
                                        className: "inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:shadow-2xl transition-all hover:scale-105",
                                        children: [
                                            "Get Started Today",
                                            /*#__PURE__*/ _jsx(ArrowRight, {
                                                size: 20
                                            })
                                        ]
                                    })
                                ]
                            })
                        })
                    })
                ]
            }),
            /*#__PURE__*/ _jsx(Footer, {})
        ]
    });
}
