import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'motion/react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { useGetProjectsQuery } from '../api/apiSlice';
export function Projects() {
    const { data: projectsData } = useGetProjectsQuery();
    const fallbackProjects = [
        {
            title: 'Healthcare AI Diagnosis',
            category: 'Healthcare',
            description: 'AI-powered diagnostic system that improved accuracy by 45% and reduced diagnosis time by 60%.',
            image: 'https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzczMTA4MjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            tags: [
                'Machine Learning',
                'Computer Vision',
                'Healthcare'
            ]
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
            ]
        },
        {
            title: 'Smart Manufacturing',
            category: 'Manufacturing',
            description: 'IoT and AI integration that reduced production downtime by 50% and optimized resource allocation.',
            image: 'https://images.unsplash.com/photo-1761857352384-aaae23a714a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBhdXRvbWF0aW9ufGVufDF8fHx8MTc3MzExNzk5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            tags: [
                'IoT',
                'Automation',
                'Manufacturing'
            ]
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
            ]
        }
    ];
    const normalizeProject = (project)=>({
            ...project,
            image: project.image || project.imageUrl
        });
    const projects = (projectsData && projectsData.length ? projectsData : fallbackProjects).map(normalizeProject);
    return /*#__PURE__*/ _jsx("section", {
        id: "projects",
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
                            className: "text-4xl sm:text-5xl font-bold mb-4 text-white",
                            children: [
                                "Featured ",
                                /*#__PURE__*/ _jsx("span", {
                                    className: "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
                                    children: "Projects"
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("p", {
                            className: "text-xl text-gray-400 max-w-3xl mx-auto",
                            children: "Discover how we've helped businesses transform with AI-powered solutions"
                        })
                    ]
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                    children: projects.map((project, index)=>/*#__PURE__*/ _jsxs(motion.div, {
                            className: "group bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300",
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
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "relative h-64 overflow-hidden",
                                    children: [
                                        /*#__PURE__*/ _jsx("img", {
                                            src: project.image,
                                            alt: project.title,
                                            className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        }),
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                                        }),
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "absolute top-4 left-4",
                                            children: /*#__PURE__*/ _jsx("span", {
                                                className: "px-4 py-2 bg-blue-600/90 backdrop-blur-sm text-white rounded-full text-sm font-semibold",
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
                                            className: "text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors",
                                            children: project.title
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-gray-400 mb-4 leading-relaxed",
                                            children: project.description
                                        }),
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "flex flex-wrap gap-2 mb-4",
                                            children: project.tags.map((tag, tagIndex)=>/*#__PURE__*/ _jsx("span", {
                                                    className: "px-3 py-1 bg-gray-800 text-gray-300 text-xs font-medium rounded-full border border-gray-700",
                                                    children: tag
                                                }, tagIndex))
                                        }),
                                        /*#__PURE__*/ _jsxs(Link, {
                                            to: "/case-studies",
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
                }),
                /*#__PURE__*/ _jsx(motion.div, {
                    className: "mt-12 text-center",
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
                        delay: 0.4
                    },
                    children: /*#__PURE__*/ _jsx(Link, {
                        to: "/projects",
                        children: /*#__PURE__*/ _jsxs("button", {
                            className: "px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-shadow inline-flex items-center gap-2",
                            children: [
                                "View All Projects",
                                /*#__PURE__*/ _jsx(ArrowRight, {
                                    size: 20
                                })
                            ]
                        })
                    })
                })
            ]
        })
    });
}
