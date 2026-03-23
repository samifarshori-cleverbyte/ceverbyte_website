import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { ExternalLink, ArrowRight, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useGetProjectsQuery } from '../api/apiSlice';
export function ProjectsPage() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const { data: projectsData } = useGetProjectsQuery(selectedCategory);
    const categories = [
        'All',
        'Healthcare',
        'Finance',
        'E-Commerce',
        'Manufacturing',
        'Education'
    ];
    const fallbackProjects = [
        {
            title: 'Healthcare AI Diagnosis System',
            category: 'Healthcare',
            description: 'AI-powered diagnostic system that improved accuracy by 45% and reduced diagnosis time by 60%.',
            image: 'https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzczMTA4MjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            tags: [
                'Machine Learning',
                'Computer Vision',
                'Healthcare'
            ],
            results: [
                '45% improved accuracy',
                '60% reduced diagnosis time',
                '99.2% reliability'
            ],
            client: 'Major Healthcare Provider'
        },
        {
            title: 'Retail Analytics Platform',
            category: 'E-Commerce',
            description: 'Predictive analytics solution that increased sales by 30% through intelligent customer insights.',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MzA4MTcyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            tags: [
                'Data Analytics',
                'Predictive AI',
                'Retail'
            ],
            results: [
                '30% sales increase',
                '40% better targeting',
                '2x customer engagement'
            ],
            client: 'Global Retail Chain'
        },
        {
            title: 'Smart Manufacturing Automation',
            category: 'Manufacturing',
            description: 'IoT and AI integration that reduced production downtime by 50% and optimized resource allocation.',
            image: 'https://images.unsplash.com/photo-1761857352384-aaae23a714a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBhdXRvbWF0aW9ufGVufDF8fHx8MTc3MzExNzk5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            tags: [
                'IoT',
                'Automation',
                'Manufacturing'
            ],
            results: [
                '50% reduced downtime',
                '35% cost savings',
                '70% efficiency gain'
            ],
            client: 'Industrial Manufacturer'
        },
        {
            title: 'Financial Fraud Detection',
            category: 'Finance',
            description: 'Real-time fraud detection system with 99.2% accuracy, preventing millions in potential losses.',
            image: 'https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzMwMzMxMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            tags: [
                'Security',
                'Machine Learning',
                'Finance'
            ],
            results: [
                '99.2% detection rate',
                '$5M+ losses prevented',
                'Real-time alerts'
            ],
            client: 'Banking Institution'
        },
        {
            title: 'EdTech Learning Platform',
            category: 'Education',
            description: 'Personalized AI-driven learning platform that adapts to individual student needs and learning styles.',
            image: 'https://images.unsplash.com/photo-1762279389083-abf71f22d338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMHZpc3VhbGl6YXRpb258ZW58MXx8fHwxNzczMTI0NzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            tags: [
                'Education',
                'Personalization',
                'NLP'
            ],
            results: [
                '65% improved engagement',
                '40% better retention',
                '100K+ students'
            ],
            client: 'Online Learning Platform'
        },
        {
            title: 'Supply Chain Optimization',
            category: 'E-Commerce',
            description: 'AI-powered supply chain system that optimized inventory and reduced logistics costs significantly.',
            image: 'https://images.unsplash.com/photo-1672385277648-85eddc237a2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwY29kaW5nfGVufDF8fHx8MTc3MzA2MTAxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            tags: [
                'Optimization',
                'Logistics',
                'AI'
            ],
            results: [
                '25% cost reduction',
                '90% forecast accuracy',
                '50% faster delivery'
            ],
            client: 'E-commerce Giant'
        }
    ];
    const normalizeProject = (project)=>({
            ...project,
            image: project.image || project.imageUrl
        });
    const projects = (projectsData && projectsData.length ? projectsData : fallbackProjects).map(normalizeProject);
    const filteredProjects = selectedCategory === 'All' ? projects : projects.filter((p)=>p.category === selectedCategory);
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
                                                "Our ",
                                                /*#__PURE__*/ _jsx("span", {
                                                    className: "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
                                                    children: "Projects"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-xl text-gray-200 max-w-3xl mx-auto",
                                            children: "Explore how we've helped businesses transform with AI-powered solutions"
                                        })
                                    ]
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("section", {
                        className: "py-8 bg-gray-900 border-b border-gray-800",
                        children: /*#__PURE__*/ _jsx("div", {
                            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                            children: /*#__PURE__*/ _jsx("div", {
                                className: "flex flex-wrap gap-4 justify-center",
                                children: categories.map((category)=>/*#__PURE__*/ _jsx("button", {
                                        onClick: ()=>setSelectedCategory(category),
                                        className: `px-6 py-2 rounded-full font-medium transition-all ${selectedCategory === category ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg' : 'bg-gray-800 border border-gray-700 text-gray-300 hover:bg-gray-700'}`,
                                        children: category
                                    }, category))
                            })
                        })
                    }),
                    /*#__PURE__*/ _jsx("section", {
                        className: "py-20 bg-gray-900",
                        children: /*#__PURE__*/ _jsx("div", {
                            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                            children: /*#__PURE__*/ _jsx("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                                children: filteredProjects.map((project, index)=>/*#__PURE__*/ _jsxs(motion.div, {
                                        className: "group bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300",
                                        initial: {
                                            opacity: 0,
                                            y: 30
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        transition: {
                                            duration: 0.6,
                                            delay: index * 0.1
                                        },
                                        whileHover: {
                                            y: -8
                                        },
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "relative h-64 overflow-hidden",
                                                children: [
                                                    /*#__PURE__*/ _jsx("img", {
                                                        src: project.image,
                                                        alt: project.title,
                                                        className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                    }),
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
                                                    }),
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "absolute top-4 left-4",
                                                        children: /*#__PURE__*/ _jsx("span", {
                                                            className: "px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold",
                                                            children: project.category
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity",
                                                        children: /*#__PURE__*/ _jsx("div", {
                                                            className: "w-10 h-10 bg-white rounded-full flex items-center justify-center",
                                                            children: /*#__PURE__*/ _jsx(ExternalLink, {
                                                                size: 20,
                                                                className: "text-gray-900"
                                                            })
                                                        })
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "p-6",
                                                children: [
                                                    /*#__PURE__*/ _jsx("h3", {
                                                        className: "text-2xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors",
                                                        children: project.title
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        className: "text-gray-400 mb-4 leading-relaxed",
                                                        children: project.description
                                                    }),
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "flex flex-wrap gap-2 mb-4",
                                                        children: project.tags.map((tag, tagIndex)=>/*#__PURE__*/ _jsx("span", {
                                                                className: "px-3 py-1 bg-gray-900 border border-gray-700 text-gray-400 text-xs font-medium rounded-full",
                                                                children: tag
                                                            }, tagIndex))
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "space-y-2 mb-4 border-t border-gray-700 pt-4",
                                                        children: [
                                                            /*#__PURE__*/ _jsx("p", {
                                                                className: "text-sm font-semibold text-gray-300 mb-2",
                                                                children: "Key Results:"
                                                            }),
                                                            project.results.map((result, idx)=>/*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-start gap-2 text-sm text-gray-400",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx(CheckCircle, {
                                                                            size: 16,
                                                                            className: "text-green-400 flex-shrink-0 mt-0.5"
                                                                        }),
                                                                        /*#__PURE__*/ _jsx("span", {
                                                                            children: result
                                                                        })
                                                                    ]
                                                                }, idx))
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsxs("button", {
                                                        className: "flex items-center gap-2 text-blue-400 font-semibold group/link",
                                                        children: [
                                                            "View Case Study",
                                                            /*#__PURE__*/ _jsx(ArrowRight, {
                                                                className: "group-hover/link:translate-x-1 transition-transform",
                                                                size: 16
                                                            })
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    }, index))
                            })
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
                                        children: "Ready to Start Your AI Journey?"
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "text-xl text-white/90 mb-8 max-w-2xl mx-auto",
                                        children: "Let's create the next success story together"
                                    }),
                                    /*#__PURE__*/ _jsx(Link, {
                                        to: "/start-project",
                                        children: /*#__PURE__*/ _jsxs("button", {
                                            className: "inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:shadow-2xl transition-all hover:scale-105",
                                            children: [
                                                "Start Your Project",
                                                /*#__PURE__*/ _jsx(ArrowRight, {
                                                    size: 20
                                                })
                                            ]
                                        })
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
