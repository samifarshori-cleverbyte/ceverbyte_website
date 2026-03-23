import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { CheckCircle, TrendingUp, Users, Target, Calendar, ExternalLink } from 'lucide-react';
import { Link } from 'react-router';
import { useGetCaseStudiesQuery } from '../api/apiSlice';
export function CaseStudyPage() {
    const { data: caseStudiesData } = useGetCaseStudiesQuery();
    const fallbackCaseStudies = [
        {
            id: 1,
            title: 'Healthcare AI Diagnosis System',
            client: 'MediCare Plus',
            industry: 'Healthcare',
            duration: '8 months',
            image: 'https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzczMTA4MjA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
            challenge: 'The healthcare provider faced challenges with manual diagnosis processes that were time-consuming and prone to human error. They needed an AI solution to improve accuracy and efficiency.',
            solution: 'We developed an advanced machine learning system using computer vision and deep learning algorithms to analyze medical images and patient data. The system was trained on millions of data points to achieve high accuracy.',
            results: [
                {
                    metric: '45%',
                    description: 'Improvement in diagnostic accuracy'
                },
                {
                    metric: '60%',
                    description: 'Reduction in diagnosis time'
                },
                {
                    metric: '99.2%',
                    description: 'System reliability rate'
                },
                {
                    metric: '10,000+',
                    description: 'Patients diagnosed monthly'
                }
            ],
            technologies: [
                'TensorFlow',
                'Python',
                'Computer Vision',
                'AWS',
                'React'
            ],
            testimonial: {
                quote: 'CleverByte Technologies transformed our diagnostic process. The AI system they built has saved countless hours and significantly improved patient outcomes.',
                author: 'Dr. Sarah Johnson',
                position: 'Chief Medical Officer, MediCare Plus'
            }
        },
        {
            id: 2,
            title: 'Retail Analytics Platform',
            client: 'ShopMax Global',
            industry: 'E-Commerce',
            duration: '6 months',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MzA4MTcyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
            challenge: 'The retail chain struggled with understanding customer behavior patterns and optimizing inventory management, leading to lost sales opportunities and excess stock.',
            solution: 'We implemented a comprehensive predictive analytics platform that analyzes customer data, purchase patterns, and market trends to provide actionable insights and automated inventory recommendations.',
            results: [
                {
                    metric: '30%',
                    description: 'Increase in sales revenue'
                },
                {
                    metric: '40%',
                    description: 'Better customer targeting'
                },
                {
                    metric: '2x',
                    description: 'Customer engagement boost'
                },
                {
                    metric: '25%',
                    description: 'Reduction in inventory costs'
                }
            ],
            technologies: [
                'Python',
                'Apache Spark',
                'PostgreSQL',
                'React',
                'Azure'
            ],
            testimonial: {
                quote: 'The analytics platform exceeded our expectations. We now make data-driven decisions that have significantly boosted our bottom line.',
                author: 'Michael Chen',
                position: 'CEO, ShopMax Global'
            }
        },
        {
            id: 3,
            title: 'Smart Manufacturing Automation',
            client: 'TechFab Industries',
            industry: 'Manufacturing',
            duration: '10 months',
            image: 'https://images.unsplash.com/photo-1761857352384-aaae23a714a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBhdXRvbWF0aW9ufGVufDF8fHx8MTc3MzExNzk5NHww&ixlib=rb-4.1.0&q=80&w=1080',
            challenge: 'Frequent production downtime and inefficient resource allocation were causing significant losses. The manufacturer needed an intelligent system to optimize operations.',
            solution: 'We designed an IoT-enabled smart manufacturing system with predictive maintenance capabilities, real-time monitoring, and AI-powered resource optimization algorithms.',
            results: [
                {
                    metric: '50%',
                    description: 'Reduction in downtime'
                },
                {
                    metric: '35%',
                    description: 'Cost savings achieved'
                },
                {
                    metric: '70%',
                    description: 'Efficiency improvement'
                },
                {
                    metric: '90%',
                    description: 'Predictive maintenance accuracy'
                }
            ],
            technologies: [
                'IoT Sensors',
                'Python',
                'Machine Learning',
                'Node.js',
                'MongoDB'
            ],
            testimonial: {
                quote: 'This automation solution revolutionized our production floor. The ROI was evident within the first quarter of implementation.',
                author: 'Robert Martinez',
                position: 'Operations Director, TechFab Industries'
            }
        }
    ];
    const normalizeCaseStudy = (study)=>({
            ...study,
            image: study.image || study.imageUrl
        });
    const caseStudies = (caseStudiesData && caseStudiesData.length ? caseStudiesData : fallbackCaseStudies).map(normalizeCaseStudy);
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen bg-gray-950",
        children: [
            /*#__PURE__*/ _jsx(Header, {}),
            /*#__PURE__*/ _jsx("section", {
                className: "pt-32 pb-20 bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600",
                children: /*#__PURE__*/ _jsx("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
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
                            duration: 0.6
                        },
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ _jsx("h1", {
                                className: "text-5xl md:text-6xl font-bold text-white mb-6",
                                children: "Case Studies"
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                className: "text-xl text-blue-100 max-w-3xl mx-auto mb-8",
                                children: "Discover how we've helped businesses transform with AI-powered solutions. Real challenges, innovative solutions, measurable results."
                            }),
                            /*#__PURE__*/ _jsxs(Link, {
                                to: "/start-project",
                                className: "inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:shadow-lg transition-all",
                                children: [
                                    "Start Your Project",
                                    /*#__PURE__*/ _jsx(ExternalLink, {
                                        size: 20
                                    })
                                ]
                            })
                        ]
                    })
                })
            }),
            /*#__PURE__*/ _jsx("section", {
                className: "py-20 bg-gray-900",
                children: /*#__PURE__*/ _jsx("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: caseStudies.map((study, index)=>/*#__PURE__*/ _jsxs(motion.div, {
                            initial: {
                                opacity: 0,
                                y: 40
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
                                delay: index * 0.2
                            },
                            className: "mb-32 last:mb-0",
                            children: [
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "grid md:grid-cols-2 gap-12 items-center mb-16",
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: index % 2 === 0 ? 'order-1' : 'order-2',
                                            children: [
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full text-sm font-semibold mb-4",
                                                    children: study.industry
                                                }),
                                                /*#__PURE__*/ _jsx("h2", {
                                                    className: "text-4xl font-bold text-white mb-4",
                                                    children: study.title
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex flex-wrap gap-4 text-gray-400 mb-6",
                                                    children: [
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex items-center gap-2",
                                                            children: [
                                                                /*#__PURE__*/ _jsx(Users, {
                                                                    size: 18
                                                                }),
                                                                /*#__PURE__*/ _jsx("span", {
                                                                    children: study.client
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex items-center gap-2",
                                                            children: [
                                                                /*#__PURE__*/ _jsx(Calendar, {
                                                                    size: 18
                                                                }),
                                                                /*#__PURE__*/ _jsx("span", {
                                                                    children: study.duration
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("div", {
                                            className: index % 2 === 0 ? 'order-2' : 'order-1',
                                            children: /*#__PURE__*/ _jsx("img", {
                                                src: study.image,
                                                alt: study.title,
                                                className: "w-full h-80 object-cover rounded-2xl shadow-lg"
                                            })
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "grid md:grid-cols-2 gap-12 mb-16",
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: "bg-gray-800 border border-gray-700 p-8 rounded-2xl",
                                            children: [
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-center gap-3 mb-4",
                                                    children: [
                                                        /*#__PURE__*/ _jsx(Target, {
                                                            className: "text-blue-400",
                                                            size: 28
                                                        }),
                                                        /*#__PURE__*/ _jsx("h3", {
                                                            className: "text-2xl font-bold text-white",
                                                            children: "The Challenge"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-gray-400 leading-relaxed",
                                                    children: study.challenge
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: "bg-gradient-to-br from-blue-950 to-cyan-950 border border-blue-800 p-8 rounded-2xl",
                                            children: [
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-center gap-3 mb-4",
                                                    children: [
                                                        /*#__PURE__*/ _jsx(CheckCircle, {
                                                            className: "text-blue-400",
                                                            size: 28
                                                        }),
                                                        /*#__PURE__*/ _jsx("h3", {
                                                            className: "text-2xl font-bold text-white",
                                                            children: "The Solution"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-gray-300 leading-relaxed",
                                                    children: study.solution
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "mb-16",
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: "flex items-center gap-3 mb-8",
                                            children: [
                                                /*#__PURE__*/ _jsx(TrendingUp, {
                                                    className: "text-blue-400",
                                                    size: 28
                                                }),
                                                /*#__PURE__*/ _jsx("h3", {
                                                    className: "text-2xl font-bold text-white",
                                                    children: "Results & Impact"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6",
                                            children: study.results.map((result, idx)=>/*#__PURE__*/ _jsxs(motion.div, {
                                                    initial: {
                                                        opacity: 0,
                                                        scale: 0.9
                                                    },
                                                    whileInView: {
                                                        opacity: 1,
                                                        scale: 1
                                                    },
                                                    viewport: {
                                                        once: true
                                                    },
                                                    transition: {
                                                        duration: 0.4,
                                                        delay: idx * 0.1
                                                    },
                                                    className: "bg-gray-800 border-2 border-blue-900 p-6 rounded-xl text-center hover:border-blue-600 transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-2",
                                                            children: result.metric
                                                        }),
                                                        /*#__PURE__*/ _jsx("p", {
                                                            className: "text-gray-400 text-sm",
                                                            children: result.description
                                                        })
                                                    ]
                                                }, idx))
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "mb-16",
                                    children: [
                                        /*#__PURE__*/ _jsx("h3", {
                                            className: "text-xl font-bold text-white mb-4",
                                            children: "Technologies Used"
                                        }),
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "flex flex-wrap gap-3",
                                            children: study.technologies.map((tech, idx)=>/*#__PURE__*/ _jsx("span", {
                                                    className: "px-4 py-2 bg-gray-800 border border-gray-700 text-gray-300 rounded-full text-sm font-medium",
                                                    children: tech
                                                }, idx))
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "bg-gradient-to-r from-blue-600 to-cyan-600 p-8 md:p-12 rounded-2xl text-white",
                                    children: [
                                        /*#__PURE__*/ _jsxs("p", {
                                            className: "text-xl md:text-2xl font-medium mb-6 italic",
                                            children: [
                                                '"',
                                                study.testimonial.quote,
                                                '"'
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "font-bold text-lg",
                                                    children: study.testimonial.author
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-blue-100",
                                                    children: study.testimonial.position
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }, study.id))
                })
            }),
            /*#__PURE__*/ _jsx("section", {
                className: "py-20 bg-gray-950",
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
                            duration: 0.6
                        },
                        children: [
                            /*#__PURE__*/ _jsx("h2", {
                                className: "text-4xl font-bold text-white mb-6",
                                children: "Ready to Transform Your Business?"
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                className: "text-xl text-gray-400 mb-8",
                                children: "Let's discuss how we can help you achieve similar results with our AI solutions."
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                className: "flex flex-col sm:flex-row gap-4 justify-center",
                                children: [
                                    /*#__PURE__*/ _jsx(Link, {
                                        to: "/start-project",
                                        className: "px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold hover:shadow-lg transition-all",
                                        children: "Start Your Project"
                                    }),
                                    /*#__PURE__*/ _jsx(Link, {
                                        to: "/contact",
                                        className: "px-8 py-4 bg-gray-800 text-white border-2 border-gray-700 rounded-full font-semibold hover:border-blue-600 transition-colors",
                                        children: "Contact Us"
                                    })
                                ]
                            })
                        ]
                    })
                })
            }),
            /*#__PURE__*/ _jsx(Footer, {})
        ]
    });
}
