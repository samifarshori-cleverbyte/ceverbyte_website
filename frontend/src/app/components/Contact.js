import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { useSubmitContactMutation } from '../api/apiSlice';
export function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        message: ''
    });
    const [submitContact] = useSubmitContactMutation();
    const handleSubmit = async (e)=>{
        e.preventDefault();
        try {
            await submitContact(formData).unwrap();
            alert('Thank you for your message! We will get back to you soon.');
            setFormData({
                name: '',
                email: '',
                company: '',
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
            title: 'Email',
            content: 'info@aisolutions.com',
            link: 'mailto:info@aisolutions.com'
        },
        {
            icon: Phone,
            title: 'Phone',
            content: '+1 (555) 123-4567',
            link: 'tel:+15551234567'
        },
        {
            icon: MapPin,
            title: 'Location',
            content: 'San Francisco, CA 94102',
            link: '#'
        }
    ];
    return /*#__PURE__*/ _jsx("section", {
        id: "contact",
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
                            className: "text-4xl sm:text-5xl font-bold mb-4 text-white",
                            children: [
                                "Get In ",
                                /*#__PURE__*/ _jsx("span", {
                                    className: "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
                                    children: "Touch"
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("p", {
                            className: "text-xl text-gray-400 max-w-3xl mx-auto",
                            children: "Ready to transform your business with AI? Let's discuss your project"
                        })
                    ]
                }),
                /*#__PURE__*/ _jsxs("div", {
                    className: "grid grid-cols-1 lg:grid-cols-2 gap-12",
                    children: [
                        /*#__PURE__*/ _jsx(motion.div, {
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
                                className: "bg-gray-800 border border-gray-700 rounded-2xl p-8",
                                children: [
                                    /*#__PURE__*/ _jsx("h3", {
                                        className: "text-2xl font-bold mb-6 text-white",
                                        children: "Send us a message"
                                    }),
                                    /*#__PURE__*/ _jsxs("form", {
                                        onSubmit: handleSubmit,
                                        className: "space-y-6",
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
                                                        className: "w-full px-4 py-3 bg-gray-900 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-gray-500",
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
                                                        className: "w-full px-4 py-3 bg-gray-900 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-gray-500",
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
                                                        className: "w-full px-4 py-3 bg-gray-900 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-gray-500",
                                                        placeholder: "Your Company"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                children: [
                                                    /*#__PURE__*/ _jsx("label", {
                                                        htmlFor: "message",
                                                        className: "block text-sm font-medium text-gray-300 mb-2",
                                                        children: "Message *"
                                                    }),
                                                    /*#__PURE__*/ _jsx("textarea", {
                                                        id: "message",
                                                        name: "message",
                                                        value: formData.message,
                                                        onChange: handleChange,
                                                        required: true,
                                                        rows: 5,
                                                        className: "w-full px-4 py-3 bg-gray-900 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none placeholder-gray-500",
                                                        placeholder: "Tell us about your project..."
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs(motion.button, {
                                                type: "submit",
                                                className: "w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/50 transition-shadow",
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
                            className: "space-y-8",
                            children: [
                                /*#__PURE__*/ _jsx("div", {
                                    className: "space-y-6",
                                    children: contactInfo.map((info, index)=>/*#__PURE__*/ _jsxs(motion.a, {
                                            href: info.link,
                                            className: "flex items-start gap-4 p-6 bg-gray-800 border border-gray-700 rounded-xl hover:bg-gray-750 transition-colors",
                                            initial: {
                                                opacity: 0,
                                                y: 20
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
                                                    className: "flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center",
                                                    children: /*#__PURE__*/ _jsx(info.icon, {
                                                        className: "text-white",
                                                        size: 24
                                                    })
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h4", {
                                                            className: "font-semibold text-white mb-1",
                                                            children: info.title
                                                        }),
                                                        /*#__PURE__*/ _jsx("p", {
                                                            className: "text-gray-400",
                                                            children: info.content
                                                        })
                                                    ]
                                                })
                                            ]
                                        }, index))
                                }),
                                /*#__PURE__*/ _jsxs(motion.div, {
                                    className: "relative rounded-2xl overflow-hidden shadow-lg shadow-black/40 h-64",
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
                                        duration: 0.8,
                                        delay: 0.3
                                    },
                                    children: [
                                        /*#__PURE__*/ _jsx("img", {
                                            src: "https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzczMTI3MTk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                                            alt: "Office",
                                            className: "w-full h-full object-cover"
                                        }),
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6",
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
                                })
                            ]
                        })
                    ]
                })
            ]
        })
    });
}
