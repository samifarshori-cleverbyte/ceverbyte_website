import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { useGetBlogPostsQuery } from '../api/apiSlice';
export function BlogPage() {
    const { data: blogData } = useGetBlogPostsQuery();
    const fallbackPosts = [
        {
            title: 'The Future of AI in Healthcare: Transforming Patient Care',
            excerpt: 'Discover how artificial intelligence is revolutionizing healthcare delivery, from diagnosis to treatment planning, and what it means for the future of medicine.',
            image: 'https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzczMTA4MjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            author: 'Dr. Sarah Johnson',
            date: 'March 8, 2026',
            category: 'Healthcare',
            readTime: '8 min read',
            featured: true
        },
        {
            title: 'Machine Learning Best Practices for Enterprise',
            excerpt: 'A comprehensive guide to implementing machine learning solutions at scale in enterprise environments.',
            image: 'https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzMwMzMxMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            author: 'Michael Chen',
            date: 'March 5, 2026',
            category: 'Machine Learning',
            readTime: '6 min read'
        },
        {
            title: 'Understanding Natural Language Processing in 2026',
            excerpt: 'Explore the latest advancements in NLP and how they are changing the way we interact with technology.',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MzA4MTcyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            author: 'Emily Rodriguez',
            date: 'March 2, 2026',
            category: 'NLP',
            readTime: '5 min read'
        },
        {
            title: 'AI-Powered Automation: ROI and Implementation',
            excerpt: 'Learn how to calculate ROI and successfully implement AI automation in your business processes.',
            image: 'https://images.unsplash.com/photo-1761857352384-aaae23a714a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBhdXRvbWF0aW9ufGVufDF8fHx8MTc3MzExNzk5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            author: 'David Kim',
            date: 'February 28, 2026',
            category: 'Automation',
            readTime: '7 min read'
        },
        {
            title: 'Data Privacy and AI: Navigating Regulations',
            excerpt: 'Understanding the latest data privacy regulations and how they impact AI development.',
            image: 'https://images.unsplash.com/photo-1672385277648-85eddc237a2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwY29kaW5nfGVufDF8fHx8MTc3MzA2MTAxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            author: 'Sarah Johnson',
            date: 'February 25, 2026',
            category: 'Security',
            readTime: '9 min read'
        },
        {
            title: 'Computer Vision Applications in Retail',
            excerpt: 'How computer vision is transforming the retail experience and driving customer engagement.',
            image: 'https://images.unsplash.com/photo-1762279389083-abf71f22d338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMHZpc3VhbGl6YXRpb258ZW58MXx8fHwxNzczMTI0NzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            author: 'Michael Chen',
            date: 'February 22, 2026',
            category: 'Computer Vision',
            readTime: '6 min read'
        },
        {
            title: 'Building Ethical AI: A Framework for Developers',
            excerpt: 'Essential guidelines and best practices for developing ethical and responsible AI systems.',
            image: 'https://images.unsplash.com/photo-1769740333462-9a63bfa914bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NzMxMTMyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            author: 'Emily Rodriguez',
            date: 'February 19, 2026',
            category: 'AI Ethics',
            readTime: '10 min read'
        }
    ];
    const normalizePost = (post)=>({
            ...post,
            image: post.image || post.imageUrl,
            featured: Boolean(post.featured)
        });
    const posts = (blogData && blogData.length ? blogData : fallbackPosts).map(normalizePost);
    const featuredPost = posts.find((post)=>post.featured) || posts[0] || fallbackPosts[0];
    const blogPosts = posts.filter((post)=>post !== featuredPost);
    const categories = [
        'All',
        'Machine Learning',
        'NLP',
        'Automation',
        'Healthcare',
        'Security',
        'Computer Vision',
        'AI Ethics'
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
                                                "Our ",
                                                /*#__PURE__*/ _jsx("span", {
                                                    className: "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
                                                    children: "Blog"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-xl text-gray-200 max-w-3xl mx-auto",
                                            children: "Insights, trends, and thought leadership in artificial intelligence"
                                        })
                                    ]
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("section", {
                        className: "py-12 bg-gray-900",
                        children: /*#__PURE__*/ _jsx("div", {
                            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                            children: /*#__PURE__*/ _jsx(motion.div, {
                                className: "bg-gray-800 border border-gray-700 rounded-3xl overflow-hidden shadow-2xl",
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
                                children: /*#__PURE__*/ _jsxs("div", {
                                    className: "grid grid-cols-1 lg:grid-cols-2 gap-0",
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: "relative h-96 lg:h-auto",
                                            children: [
                                                /*#__PURE__*/ _jsx("img", {
                                                    src: featuredPost.image,
                                                    alt: featuredPost.title,
                                                    className: "w-full h-full object-cover"
                                                }),
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "absolute top-4 left-4",
                                                    children: /*#__PURE__*/ _jsx("span", {
                                                        className: "px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold",
                                                        children: "Featured"
                                                    })
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: "p-8 lg:p-12 flex flex-col justify-center",
                                            children: [
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-center gap-2 mb-4",
                                                    children: [
                                                        /*#__PURE__*/ _jsx(Tag, {
                                                            size: 16,
                                                            className: "text-blue-400"
                                                        }),
                                                        /*#__PURE__*/ _jsx("span", {
                                                            className: "text-sm font-semibold text-blue-400",
                                                            children: featuredPost.category
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsx("h2", {
                                                    className: "text-3xl lg:text-4xl font-bold mb-4 text-white",
                                                    children: featuredPost.title
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-gray-400 text-lg mb-6 leading-relaxed",
                                                    children: featuredPost.excerpt
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-center gap-6 text-sm text-gray-400 mb-6",
                                                    children: [
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex items-center gap-2",
                                                            children: [
                                                                /*#__PURE__*/ _jsx(User, {
                                                                    size: 16
                                                                }),
                                                                /*#__PURE__*/ _jsx("span", {
                                                                    children: featuredPost.author
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex items-center gap-2",
                                                            children: [
                                                                /*#__PURE__*/ _jsx(Calendar, {
                                                                    size: 16
                                                                }),
                                                                /*#__PURE__*/ _jsx("span", {
                                                                    children: featuredPost.date
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ _jsx("span", {
                                                            children: featuredPost.readTime
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("button", {
                                                    className: "flex items-center gap-2 text-blue-400 font-semibold text-lg group",
                                                    children: [
                                                        "Read Article",
                                                        /*#__PURE__*/ _jsx(ArrowRight, {
                                                            className: "group-hover:translate-x-1 transition-transform",
                                                            size: 20
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                })
                            })
                        })
                    }),
                    /*#__PURE__*/ _jsx("section", {
                        className: "py-8 bg-gray-950 border-y border-gray-800",
                        children: /*#__PURE__*/ _jsx("div", {
                            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                            children: /*#__PURE__*/ _jsx("div", {
                                className: "flex flex-wrap gap-3 justify-center",
                                children: categories.map((category, index)=>/*#__PURE__*/ _jsx(motion.button, {
                                        className: "px-5 py-2 bg-gray-800 border border-gray-700 text-gray-300 rounded-full text-sm font-medium hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm",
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
                                            duration: 0.3,
                                            delay: index * 0.05
                                        },
                                        whileHover: {
                                            scale: 1.05
                                        },
                                        children: category
                                    }, category))
                            })
                        })
                    }),
                    /*#__PURE__*/ _jsx("section", {
                        className: "py-20 bg-gray-900",
                        children: /*#__PURE__*/ _jsxs("div", {
                            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                            children: [
                                /*#__PURE__*/ _jsx("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
                                    children: blogPosts.map((post, index)=>/*#__PURE__*/ _jsxs(motion.article, {
                                            className: "group bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300",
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
                                                    className: "relative h-48 overflow-hidden",
                                                    children: [
                                                        /*#__PURE__*/ _jsx("img", {
                                                            src: post.image,
                                                            alt: post.title,
                                                            className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "absolute top-4 left-4",
                                                            children: /*#__PURE__*/ _jsx("span", {
                                                                className: "px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold",
                                                                children: post.category
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "p-6",
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h3", {
                                                            className: "text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors line-clamp-2",
                                                            children: post.title
                                                        }),
                                                        /*#__PURE__*/ _jsx("p", {
                                                            className: "text-gray-400 mb-4 line-clamp-3",
                                                            children: post.excerpt
                                                        }),
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex items-center justify-between text-sm text-gray-500 mb-4 pb-4 border-b border-gray-700",
                                                            children: [
                                                                /*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx(User, {
                                                                            size: 14
                                                                        }),
                                                                        /*#__PURE__*/ _jsx("span", {
                                                                            children: post.author
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ _jsx("span", {
                                                                    children: post.readTime
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex items-center justify-between",
                                                            children: [
                                                                /*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-center gap-2 text-sm text-gray-500",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx(Calendar, {
                                                                            size: 14
                                                                        }),
                                                                        /*#__PURE__*/ _jsx("span", {
                                                                            children: post.date
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ _jsxs("button", {
                                                                    className: "text-blue-400 font-semibold text-sm flex items-center gap-1 group/btn",
                                                                    children: [
                                                                        "Read",
                                                                        /*#__PURE__*/ _jsx(ArrowRight, {
                                                                            className: "group-hover/btn:translate-x-1 transition-transform",
                                                                            size: 14
                                                                        })
                                                                    ]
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
                                        opacity: 0
                                    },
                                    whileInView: {
                                        opacity: 1
                                    },
                                    viewport: {
                                        once: true
                                    },
                                    transition: {
                                        duration: 0.6
                                    },
                                    children: /*#__PURE__*/ _jsxs("button", {
                                        className: "px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold hover:shadow-lg transition-all inline-flex items-center gap-2",
                                        children: [
                                            "Load More Articles",
                                            /*#__PURE__*/ _jsx(ArrowRight, {
                                                size: 20
                                            })
                                        ]
                                    })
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
