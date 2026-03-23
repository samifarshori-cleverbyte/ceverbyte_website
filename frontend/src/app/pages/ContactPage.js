import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Clock, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { useSubmitContactMutation } from '../api/apiSlice';
export function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        budget: '',
        message: ''
    });
    const [submitContact] = useSubmitContactMutation();
    const handleSubmit = async (e)=>{
        e.preventDefault();
        try {
            await submitContact(formData).unwrap();
            alert('Thank you for your message! We will get back to you within 24 hours.');
            setFormData({
                name: '',
                email: '',
                company: '',
                phone: '',
                service: '',
                budget: '',
                message: ''
            });
        } catch (error) {
            console.error('Contact submission failed:', error);
            alert('Sorry, something went wrong. Please try again.');
        }
    };
    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const contactInfo = [
        {
            icon: Mail,
            title: 'Email Us',
            content: 'info@cleverbyte.com',
            link: 'mailto:info@cleverbyte.com',
            description: 'Drop us a line anytime'
        },
        {
            icon: Phone,
            title: 'Call Us',
            content: '+1 (555) 123-4567',
            link: 'tel:+15551234567',
            description: 'Mon-Fri from 8am to 6pm'
        },
        {
            icon: MapPin,
            title: 'Visit Us',
            content: '123 AI Street, San Francisco, CA 94102',
            link: '#',
            description: 'Come say hello'
        }
    ];
    const officeHours = [
        {
            day: 'Monday - Friday',
            hours: '8:00 AM - 6:00 PM'
        },
        {
            day: 'Saturday',
            hours: '9:00 AM - 2:00 PM'
        },
        {
            day: 'Sunday',
            hours: 'Closed'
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
                                                "Get In ",
                                                /*#__PURE__*/ _jsx("span", {
                                                    className: "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
                                                    children: "Touch"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-xl text-gray-200 max-w-3xl mx-auto",
                                            children: "Ready to transform your business with AI? Let's discuss your project"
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
                                /*#__PURE__*/ _jsx("div", {
                                    className: "grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12",
                                    children: contactInfo.map((info, index)=>/*#__PURE__*/ _jsxs(motion.a, {
                                            href: info.link,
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
                                                    children: /*#__PURE__*/ _jsx(info.icon, {
                                                        className: "text-white",
                                                        size: 28
                                                    })
                                                }),
                                                /*#__PURE__*/ _jsx("h3", {
                                                    className: "text-xl font-bold mb-2 text-white",
                                                    children: info.title
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-gray-400 text-sm mb-2",
                                                    children: info.description
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-blue-400 font-semibold",
                                                    children: info.content
                                                })
                                            ]
                                        }, index))
                                }),
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "grid grid-cols-1 lg:grid-cols-3 gap-12",
                                    children: [
                                        /*#__PURE__*/ _jsx(motion.div, {
                                            className: "lg:col-span-2",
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
                                            children: /*#__PURE__*/ _jsxs("div", {
                                                className: "bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-lg",
                                                children: [
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "flex items-center gap-3 mb-6",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(MessageSquare, {
                                                                className: "text-blue-400",
                                                                size: 28
                                                            }),
                                                            /*#__PURE__*/ _jsx("h2", {
                                                                className: "text-3xl font-bold text-white",
                                                                children: "Send us a message"
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsxs("form", {
                                                        onSubmit: handleSubmit,
                                                        className: "space-y-6",
                                                        children: [
                                                            /*#__PURE__*/ _jsxs("div", {
                                                                className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                                                                children: [
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx("label", {
                                                                                htmlFor: "name",
                                                                                className: "block text-sm font-medium text-gray-300 mb-2",
                                                                                children: "Your Name *"
                                                                            }),
                                                                            /*#__PURE__*/ _jsx("input", {
                                                                                type: "text",
                                                                                id: "name",
                                                                                name: "name",
                                                                                value: formData.name,
                                                                                onChange: handleChange,
                                                                                required: true,
                                                                                className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all",
                                                                                placeholder: "John Doe"
                                                                            })
                                                                        ]
                                                                    }),
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx("label", {
                                                                                htmlFor: "email",
                                                                                className: "block text-sm font-medium text-gray-300 mb-2",
                                                                                children: "Email Address *"
                                                                            }),
                                                                            /*#__PURE__*/ _jsx("input", {
                                                                                type: "email",
                                                                                id: "email",
                                                                                name: "email",
                                                                                value: formData.email,
                                                                                onChange: handleChange,
                                                                                required: true,
                                                                                className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all",
                                                                                placeholder: "john@example.com"
                                                                            })
                                                                        ]
                                                                    }),
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx("label", {
                                                                                htmlFor: "company",
                                                                                className: "block text-sm font-medium text-gray-300 mb-2",
                                                                                children: "Company"
                                                                            }),
                                                                            /*#__PURE__*/ _jsx("input", {
                                                                                type: "text",
                                                                                id: "company",
                                                                                name: "company",
                                                                                value: formData.company,
                                                                                onChange: handleChange,
                                                                                className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all",
                                                                                placeholder: "Your Company"
                                                                            })
                                                                        ]
                                                                    }),
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx("label", {
                                                                                htmlFor: "phone",
                                                                                className: "block text-sm font-medium text-gray-300 mb-2",
                                                                                children: "Phone Number"
                                                                            }),
                                                                            /*#__PURE__*/ _jsx("input", {
                                                                                type: "tel",
                                                                                id: "phone",
                                                                                name: "phone",
                                                                                value: formData.phone,
                                                                                onChange: handleChange,
                                                                                className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all",
                                                                                placeholder: "+1 (555) 000-0000"
                                                                            })
                                                                        ]
                                                                    }),
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx("label", {
                                                                                htmlFor: "service",
                                                                                className: "block text-sm font-medium text-gray-300 mb-2",
                                                                                children: "Service Interested In"
                                                                            }),
                                                                            /*#__PURE__*/ _jsxs("select", {
                                                                                id: "service",
                                                                                name: "service",
                                                                                value: formData.service,
                                                                                onChange: handleChange,
                                                                                className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all",
                                                                                children: [
                                                                                    /*#__PURE__*/ _jsx("option", {
                                                                                        value: "",
                                                                                        children: "Select a service"
                                                                                    }),
                                                                                    /*#__PURE__*/ _jsx("option", {
                                                                                        value: "machine-learning",
                                                                                        children: "Machine Learning"
                                                                                    }),
                                                                                    /*#__PURE__*/ _jsx("option", {
                                                                                        value: "ai-chatbots",
                                                                                        children: "AI Chatbots"
                                                                                    }),
                                                                                    /*#__PURE__*/ _jsx("option", {
                                                                                        value: "data-analytics",
                                                                                        children: "Data Analytics"
                                                                                    }),
                                                                                    /*#__PURE__*/ _jsx("option", {
                                                                                        value: "predictive-analytics",
                                                                                        children: "Predictive Analytics"
                                                                                    }),
                                                                                    /*#__PURE__*/ _jsx("option", {
                                                                                        value: "ai-security",
                                                                                        children: "AI Security"
                                                                                    }),
                                                                                    /*#__PURE__*/ _jsx("option", {
                                                                                        value: "automation",
                                                                                        children: "Process Automation"
                                                                                    })
                                                                                ]
                                                                            })
                                                                        ]
                                                                    }),
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx("label", {
                                                                                htmlFor: "budget",
                                                                                className: "block text-sm font-medium text-gray-300 mb-2",
                                                                                children: "Project Budget"
                                                                            }),
                                                                            /*#__PURE__*/ _jsxs("select", {
                                                                                id: "budget",
                                                                                name: "budget",
                                                                                value: formData.budget,
                                                                                onChange: handleChange,
                                                                                className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all",
                                                                                children: [
                                                                                    /*#__PURE__*/ _jsx("option", {
                                                                                        value: "",
                                                                                        children: "Select budget range"
                                                                                    }),
                                                                                    /*#__PURE__*/ _jsx("option", {
                                                                                        value: "10k-25k",
                                                                                        children: "$10,000 - $25,000"
                                                                                    }),
                                                                                    /*#__PURE__*/ _jsx("option", {
                                                                                        value: "25k-50k",
                                                                                        children: "$25,000 - $50,000"
                                                                                    }),
                                                                                    /*#__PURE__*/ _jsx("option", {
                                                                                        value: "50k-100k",
                                                                                        children: "$50,000 - $100,000"
                                                                                    }),
                                                                                    /*#__PURE__*/ _jsx("option", {
                                                                                        value: "100k+",
                                                                                        children: "$100,000+"
                                                                                    })
                                                                                ]
                                                                            })
                                                                        ]
                                                                    })
                                                                ]
                                                            }),
                                                            /*#__PURE__*/ _jsxs("div", {
                                                                children: [
                                                                    /*#__PURE__*/ _jsx("label", {
                                                                        htmlFor: "message",
                                                                        className: "block text-sm font-medium text-gray-300 mb-2",
                                                                        children: "Project Details *"
                                                                    }),
                                                                    /*#__PURE__*/ _jsx("textarea", {
                                                                        id: "message",
                                                                        name: "message",
                                                                        value: formData.message,
                                                                        onChange: handleChange,
                                                                        required: true,
                                                                        rows: 6,
                                                                        className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all resize-none",
                                                                        placeholder: "Tell us about your project, goals, and requirements..."
                                                                    })
                                                                ]
                                                            }),
                                                            /*#__PURE__*/ _jsxs(motion.button, {
                                                                type: "submit",
                                                                className: "w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-shadow",
                                                                whileHover: {
                                                                    scale: 1.02
                                                                },
                                                                whileTap: {
                                                                    scale: 0.98
                                                                },
                                                                children: [
                                                                    "Send Message",
                                                                    /*#__PURE__*/ _jsx(Send, {
                                                                        size: 20
                                                                    })
                                                                ]
                                                            })
                                                        ]
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ _jsxs(motion.div, {
                                            className: "space-y-8",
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
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-lg",
                                                    children: [
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex items-center gap-3 mb-6",
                                                            children: [
                                                                /*#__PURE__*/ _jsx(Clock, {
                                                                    className: "text-blue-400",
                                                                    size: 24
                                                                }),
                                                                /*#__PURE__*/ _jsx("h3", {
                                                                    className: "text-xl font-bold text-white",
                                                                    children: "Office Hours"
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "space-y-4",
                                                            children: officeHours.map((schedule, index)=>/*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex justify-between items-center pb-4 border-b border-gray-700 last:border-b-0",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx("span", {
                                                                            className: "text-gray-400",
                                                                            children: schedule.day
                                                                        }),
                                                                        /*#__PURE__*/ _jsx("span", {
                                                                            className: "font-semibold text-white",
                                                                            children: schedule.hours
                                                                        })
                                                                    ]
                                                                }, index))
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "relative rounded-2xl overflow-hidden shadow-lg h-64",
                                                    children: [
                                                        /*#__PURE__*/ _jsx("img", {
                                                            src: "https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzczMTI3MTk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                                                            alt: "Office",
                                                            className: "w-full h-full object-cover"
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6",
                                                            children: /*#__PURE__*/ _jsxs("div", {
                                                                className: "text-white",
                                                                children: [
                                                                    /*#__PURE__*/ _jsx("h4", {
                                                                        className: "text-xl font-bold mb-1",
                                                                        children: "Visit Our Office"
                                                                    }),
                                                                    /*#__PURE__*/ _jsx("p", {
                                                                        className: "text-sm text-gray-200",
                                                                        children: "We'd love to meet you in person"
                                                                    })
                                                                ]
                                                            })
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-8 text-white",
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h3", {
                                                            className: "text-xl font-bold mb-4",
                                                            children: "Quick Response"
                                                        }),
                                                        /*#__PURE__*/ _jsx("p", {
                                                            className: "text-white/90 mb-4",
                                                            children: "We typically respond to all inquiries within 24 hours during business days."
                                                        }),
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex items-center gap-2 text-sm",
                                                            children: [
                                                                /*#__PURE__*/ _jsx("div", {
                                                                    className: "w-2 h-2 bg-green-400 rounded-full animate-pulse"
                                                                }),
                                                                /*#__PURE__*/ _jsx("span", {
                                                                    children: "Available Now"
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ _jsx("section", {
                        className: "h-96 bg-gray-800 relative",
                        children: /*#__PURE__*/ _jsx("div", {
                            className: "absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-900/20 to-cyan-900/20",
                            children: /*#__PURE__*/ _jsxs("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ _jsx(MapPin, {
                                        size: 48,
                                        className: "mx-auto mb-4 text-blue-400"
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "text-xl font-semibold text-gray-300",
                                        children: "Interactive Map Would Go Here"
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "text-gray-400",
                                        children: "123 AI Street, San Francisco, CA 94102"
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
