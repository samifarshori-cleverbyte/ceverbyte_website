import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { Briefcase, MapPin, Clock, DollarSign, ArrowRight, Heart, Users, Zap, Coffee, Laptop, TrendingUp } from 'lucide-react';
import { useGetCareersQuery } from '../api/apiSlice';
export function CareersPage() {
    const { data: careersData } = useGetCareersQuery();
    const benefits = [
        {
            icon: Heart,
            title: 'Health & Wellness',
            description: 'Comprehensive health insurance for you and your family'
        },
        {
            icon: Users,
            title: 'Great Team',
            description: 'Work with talented and passionate people'
        },
        {
            icon: Zap,
            title: 'Growth Opportunities',
            description: 'Continuous learning and career advancement'
        },
        {
            icon: Coffee,
            title: 'Work-Life Balance',
            description: 'Flexible hours and remote work options'
        },
        {
            icon: Laptop,
            title: 'Latest Tech',
            description: 'State-of-the-art equipment and tools'
        },
        {
            icon: TrendingUp,
            title: 'Competitive Salary',
            description: 'Industry-leading compensation packages'
        }
    ];
    const fallbackOpenings = [
        {
            title: 'Senior Machine Learning Engineer',
            department: 'Engineering',
            location: 'San Francisco, CA',
            type: 'Full-time',
            salary: '$150k - $200k',
            description: 'Lead the development of cutting-edge ML models and mentor junior engineers.'
        },
        {
            title: 'AI Research Scientist',
            department: 'Research',
            location: 'Remote',
            type: 'Full-time',
            salary: '$160k - $220k',
            description: 'Conduct groundbreaking research in deep learning and neural networks.'
        },
        {
            title: 'Data Scientist',
            department: 'Analytics',
            location: 'San Francisco, CA',
            type: 'Full-time',
            salary: '$120k - $160k',
            description: 'Transform complex data into actionable insights for our clients.'
        },
        {
            title: 'Full Stack Developer',
            department: 'Engineering',
            location: 'Hybrid',
            type: 'Full-time',
            salary: '$110k - $150k',
            description: 'Build scalable web applications that power our AI solutions.'
        },
        {
            title: 'Product Manager - AI Solutions',
            department: 'Product',
            location: 'San Francisco, CA',
            type: 'Full-time',
            salary: '$140k - $180k',
            description: 'Define product strategy and roadmap for our AI platform.'
        },
        {
            title: 'DevOps Engineer',
            department: 'Infrastructure',
            location: 'Remote',
            type: 'Full-time',
            salary: '$130k - $170k',
            description: 'Build and maintain scalable infrastructure for ML workloads.'
        }
    ];
    const openings = careersData && careersData.length ? careersData : fallbackOpenings;
    const values = [
        {
            title: 'Innovation',
            description: 'We push boundaries and embrace new ideas'
        },
        {
            title: 'Collaboration',
            description: 'Together we achieve more'
        },
        {
            title: 'Excellence',
            description: 'We strive for the highest quality'
        },
        {
            title: 'Impact',
            description: 'We create meaningful change'
        }
    ];
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen bg-gray-950",
        children: [
            /*#__PURE__*/ _jsx(Header, {}),
            /*#__PURE__*/ _jsxs("main", {
                children: [
                    /*#__PURE__*/ _jsxs("section", {
                        className: "relative pt-32 pb-20 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900 text-white overflow-hidden",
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
                                                "Join Our ",
                                                /*#__PURE__*/ _jsx("span", {
                                                    className: "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
                                                    children: "Team"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-xl text-gray-200 max-w-3xl mx-auto mb-8",
                                            children: "Build the future of AI with talented innovators from around the world"
                                        }),
                                        /*#__PURE__*/ _jsx("button", {
                                            className: "px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:shadow-2xl transition-all hover:scale-105",
                                            children: "View Open Positions"
                                        })
                                    ]
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("section", {
                        className: "py-20 bg-gray-900",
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
                                                "Why ",
                                                /*#__PURE__*/ _jsx("span", {
                                                    className: "bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent",
                                                    children: "CleverByte?"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-xl text-gray-400 max-w-3xl mx-auto",
                                            children: "Join a company that values innovation, collaboration, and your personal growth"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsx("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16",
                                    children: values.map((value, index)=>/*#__PURE__*/ _jsxs(motion.div, {
                                            className: "text-center",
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
                                            children: [
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "text-5xl font-bold text-blue-500 mb-3",
                                                    children: value.title
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-gray-400",
                                                    children: value.description
                                                })
                                            ]
                                        }, index))
                                }),
                                /*#__PURE__*/ _jsxs(motion.div, {
                                    className: "relative rounded-3xl overflow-hidden shadow-2xl",
                                    initial: {
                                        opacity: 0,
                                        scale: 0.95
                                    },
                                    whileInView: {
                                        opacity: 1,
                                        scale: 1
                                    },
                                    viewport: {
                                        once: true
                                    },
                                    transition: {
                                        duration: 0.8
                                    },
                                    children: [
                                        /*#__PURE__*/ _jsx("img", {
                                            src: "https://images.unsplash.com/photo-1769740333462-9a63bfa914bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NzMxMTMyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                                            alt: "Team",
                                            className: "w-full h-96 object-cover"
                                        }),
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-12",
                                            children: /*#__PURE__*/ _jsxs("div", {
                                                className: "text-white",
                                                children: [
                                                    /*#__PURE__*/ _jsx("h3", {
                                                        className: "text-3xl font-bold mb-2",
                                                        children: "Life at CleverByte"
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        className: "text-lg text-gray-200",
                                                        children: "Where innovation meets collaboration"
                                                    })
                                                ]
                                            })
                                        })
                                    ]
                                })
                            ]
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
                                                "Perks & ",
                                                /*#__PURE__*/ _jsx("span", {
                                                    className: "bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent",
                                                    children: "Benefits"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-xl text-gray-400 max-w-3xl mx-auto",
                                            children: "We take care of our team so they can do their best work"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsx("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
                                    children: benefits.map((benefit, index)=>/*#__PURE__*/ _jsxs(motion.div, {
                                            className: "bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all",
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
                                                    className: "w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center mb-4",
                                                    children: /*#__PURE__*/ _jsx(benefit.icon, {
                                                        className: "text-white",
                                                        size: 28
                                                    })
                                                }),
                                                /*#__PURE__*/ _jsx("h3", {
                                                    className: "text-xl font-bold mb-2 text-white",
                                                    children: benefit.title
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-gray-400",
                                                    children: benefit.description
                                                })
                                            ]
                                        }, index))
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ _jsx("section", {
                        className: "py-20 bg-gray-900",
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
                                                "Open ",
                                                /*#__PURE__*/ _jsx("span", {
                                                    className: "bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent",
                                                    children: "Positions"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-xl text-gray-400 max-w-3xl mx-auto",
                                            children: "Find your next opportunity and make an impact"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsx("div", {
                                    className: "space-y-6",
                                    children: openings.map((job, index)=>/*#__PURE__*/ _jsx(motion.div, {
                                            className: "bg-gray-800 border border-gray-700 rounded-2xl p-8 hover:shadow-xl transition-all group",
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
                                            children: /*#__PURE__*/ _jsxs("div", {
                                                className: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6",
                                                children: [
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "flex-1",
                                                        children: [
                                                            /*#__PURE__*/ _jsx("div", {
                                                                className: "flex items-start justify-between mb-4",
                                                                children: /*#__PURE__*/ _jsxs("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx("h3", {
                                                                            className: "text-2xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors",
                                                                            children: job.title
                                                                        }),
                                                                        /*#__PURE__*/ _jsx("p", {
                                                                            className: "text-gray-400 mb-4",
                                                                            children: job.description
                                                                        })
                                                                    ]
                                                                })
                                                            }),
                                                            /*#__PURE__*/ _jsxs("div", {
                                                                className: "flex flex-wrap gap-4 text-sm text-gray-400",
                                                                children: [
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        className: "flex items-center gap-2",
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx(Briefcase, {
                                                                                size: 16,
                                                                                className: "text-blue-400"
                                                                            }),
                                                                            /*#__PURE__*/ _jsx("span", {
                                                                                children: job.department
                                                                            })
                                                                        ]
                                                                    }),
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        className: "flex items-center gap-2",
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx(MapPin, {
                                                                                size: 16,
                                                                                className: "text-blue-400"
                                                                            }),
                                                                            /*#__PURE__*/ _jsx("span", {
                                                                                children: job.location
                                                                            })
                                                                        ]
                                                                    }),
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        className: "flex items-center gap-2",
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx(Clock, {
                                                                                size: 16,
                                                                                className: "text-blue-400"
                                                                            }),
                                                                            /*#__PURE__*/ _jsx("span", {
                                                                                children: job.type
                                                                            })
                                                                        ]
                                                                    }),
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        className: "flex items-center gap-2",
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx(DollarSign, {
                                                                                size: 16,
                                                                                className: "text-blue-400"
                                                                            }),
                                                                            /*#__PURE__*/ _jsx("span", {
                                                                                children: job.salary
                                                                            })
                                                                        ]
                                                                    })
                                                                ]
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsxs("button", {
                                                        className: "flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold hover:shadow-lg transition-all whitespace-nowrap group/btn",
                                                        children: [
                                                            "Apply Now",
                                                            /*#__PURE__*/ _jsx(ArrowRight, {
                                                                className: "group-hover/btn:translate-x-1 transition-transform",
                                                                size: 18
                                                            })
                                                        ]
                                                    })
                                                ]
                                            })
                                        }, index))
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ _jsx("section", {
                        className: "py-20 bg-gradient-to-r from-blue-600 to-cyan-500",
                        children: /*#__PURE__*/ _jsx("div", {
                            className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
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
                                        className: "text-4xl font-bold text-white mb-4",
                                        children: "Don't See the Right Role?"
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "text-xl text-white/90 mb-8",
                                        children: "Send us your resume and we'll keep you in mind for future opportunities"
                                    }),
                                    /*#__PURE__*/ _jsx("button", {
                                        className: "px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:shadow-2xl transition-all hover:scale-105",
                                        children: "Submit Your Resume"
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
