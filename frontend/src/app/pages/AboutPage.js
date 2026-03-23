import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { Users, Lightbulb, Heart, Zap } from 'lucide-react';
import { useGetTeamQuery } from '../api/apiSlice';
export function AboutPage() {
    const { data: teamData } = useGetTeamQuery();
    const values = [
        {
            icon: Lightbulb,
            title: 'Innovation First',
            description: 'We constantly push boundaries and explore new technologies to deliver cutting-edge solutions.'
        },
        {
            icon: Heart,
            title: 'Client-Centric',
            description: 'Your success is our priority. We build lasting partnerships based on trust and results.'
        },
        {
            icon: Zap,
            title: 'Excellence',
            description: 'We maintain the highest standards in everything we do, from code quality to client service.'
        },
        {
            icon: Users,
            title: 'Collaboration',
            description: 'We believe in the power of teamwork and collaborative problem-solving.'
        }
    ];
    const stats = [
        {
            number: '2014',
            label: 'Founded'
        },
        {
            number: '500+',
            label: 'Projects Completed'
        },
        {
            number: '98%',
            label: 'Client Satisfaction'
        },
        {
            number: '50+',
            label: 'Team Members'
        }
    ];
    const fallbackTeam = [
        {
            name: 'Sarah Johnson',
            role: 'CEO & Co-Founder',
            image: 'https://images.unsplash.com/photo-1769740333462-9a63bfa914bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NzMxMTMyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        },
        {
            name: 'Michael Chen',
            role: 'CTO & Co-Founder',
            image: 'https://images.unsplash.com/photo-1672385277648-85eddc237a2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwY29kaW5nfGVufDF8fHx8MTc3MzA2MTAxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        },
        {
            name: 'Emily Rodriguez',
            role: 'Head of AI Research',
            image: 'https://images.unsplash.com/photo-1762279389083-abf71f22d338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMHZpc3VhbGl6YXRpb258ZW58MXx8fHwxNzczMTI0NzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        },
        {
            name: 'David Kim',
            role: 'Lead Data Scientist',
            image: 'https://images.unsplash.com/photo-1760493828288-d2dbb70d18c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwaW5ub3ZhdGlvbiUyMGxhYnxlbnwxfHx8fDE3NzMxMzcyNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        }
    ];
    const team = (teamData && teamData.length ? teamData : fallbackTeam).map((member)=>({
            ...member,
            image: member.image || member.imageUrl
        }));
    const milestones = [
        {
            year: '2014',
            title: 'Company Founded',
            description: 'Started with a vision to democratize AI technology'
        },
        {
            year: '2016',
            title: 'First Major Client',
            description: 'Secured Fortune 500 partnership'
        },
        {
            year: '2018',
            title: 'Global Expansion',
            description: 'Opened offices in 5 countries'
        },
        {
            year: '2020',
            title: 'Award Recognition',
            description: 'Named "AI Innovation Leader" by Tech Magazine'
        },
        {
            year: '2023',
            title: 'Milestone Achievement',
            description: 'Delivered 500+ successful AI projects'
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
                                                "About ",
                                                /*#__PURE__*/ _jsx("span", {
                                                    className: "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
                                                    children: "CleverByte"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-xl text-gray-200 max-w-3xl mx-auto",
                                            children: "Pioneering the future of artificial intelligence since 2014"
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
                            children: /*#__PURE__*/ _jsxs("div", {
                                className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
                                children: [
                                    /*#__PURE__*/ _jsxs(motion.div, {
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
                                            /*#__PURE__*/ _jsx("h2", {
                                                className: "text-4xl font-bold mb-6 text-white",
                                                children: "Our Story"
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "space-y-4 text-gray-400 leading-relaxed",
                                                children: [
                                                    /*#__PURE__*/ _jsx("p", {
                                                        children: "Founded in 2014, CleverByte Technologies emerged from a simple yet powerful vision: to make advanced artificial intelligence accessible to businesses of all sizes."
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        children: "What started as a small team of passionate AI researchers and engineers has grown into a global organization serving clients across 15+ countries. Our journey has been marked by continuous innovation, unwavering commitment to excellence, and a deep understanding of our clients' needs."
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        children: "Today, we stand at the forefront of AI innovation, delivering solutions that not only solve today's challenges but also anticipate tomorrow's opportunities. Our success is measured not just in numbers, but in the transformative impact we create for our clients."
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx(motion.div, {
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
                                        className: "relative",
                                        children: /*#__PURE__*/ _jsx("img", {
                                            src: "https://images.unsplash.com/photo-1601509876296-aba16d4c10a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3MzEyMTU1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                                            alt: "Team",
                                            className: "rounded-2xl shadow-2xl"
                                        })
                                    })
                                ]
                            })
                        })
                    }),
                    /*#__PURE__*/ _jsx("section", {
                        className: "py-20 bg-gradient-to-r from-blue-600 to-cyan-500",
                        children: /*#__PURE__*/ _jsx("div", {
                            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                            children: /*#__PURE__*/ _jsx("div", {
                                className: "grid grid-cols-2 md:grid-cols-4 gap-8",
                                children: stats.map((stat, index)=>/*#__PURE__*/ _jsxs(motion.div, {
                                        className: "text-center",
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
                                        children: [
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "text-5xl font-bold text-white mb-2",
                                                children: stat.number
                                            }),
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "text-white/90",
                                                children: stat.label
                                            })
                                        ]
                                    }, index))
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
                                                "Our ",
                                                /*#__PURE__*/ _jsx("span", {
                                                    className: "bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent",
                                                    children: "Values"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-xl text-gray-400 max-w-3xl mx-auto",
                                            children: "The principles that guide everything we do"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsx("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8",
                                    children: values.map((value, index)=>/*#__PURE__*/ _jsxs(motion.div, {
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
                                                    className: "w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center mb-4",
                                                    children: /*#__PURE__*/ _jsx(value.icon, {
                                                        className: "text-white",
                                                        size: 24
                                                    })
                                                }),
                                                /*#__PURE__*/ _jsx("h3", {
                                                    className: "text-xl font-bold mb-3 text-white",
                                                    children: value.title
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-gray-400",
                                                    children: value.description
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
                                                "Meet Our ",
                                                /*#__PURE__*/ _jsx("span", {
                                                    className: "bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent",
                                                    children: "Leadership"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-xl text-gray-400 max-w-3xl mx-auto",
                                            children: "The visionaries driving our mission forward"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsx("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8",
                                    children: team.map((member, index)=>/*#__PURE__*/ _jsxs(motion.div, {
                                            className: "group",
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
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "relative overflow-hidden rounded-2xl mb-4",
                                                    children: [
                                                        /*#__PURE__*/ _jsx("img", {
                                                            src: member.image,
                                                            alt: member.name,
                                                            className: "w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsx("h3", {
                                                    className: "text-xl font-bold mb-1 text-white",
                                                    children: member.name
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-gray-400",
                                                    children: member.role
                                                })
                                            ]
                                        }, index))
                                })
                            ]
                        })
                    })
                ]
            }),
            /*#__PURE__*/ _jsx(Footer, {})
        ]
    });
}
