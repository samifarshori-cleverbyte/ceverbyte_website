import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'motion/react';
import { Facebook, Twitter, Linkedin, Instagram, Github } from 'lucide-react';
import { Link } from 'react-router';
import logo from '../../assets/d14d97922874dcc93915c579160f3dad3c54e05d.png';
export function Footer() {
    const currentYear = new Date().getFullYear();
    const footerLinks = {
        company: [
            {
                label: 'About Us',
                href: '/about'
            },
            {
                label: 'Careers',
                href: '/careers'
            },
            {
                label: 'Blog',
                href: '/blog'
            },
            {
                label: 'Contact',
                href: '/contact'
            }
        ],
        services: [
            {
                label: 'Machine Learning',
                href: '/services'
            },
            {
                label: 'AI Chatbots',
                href: '/services'
            },
            {
                label: 'Data Analytics',
                href: '/services'
            },
            {
                label: 'Automation',
                href: '/services'
            }
        ],
        resources: [
            {
                label: 'Case Studies',
                href: '/case-studies'
            },
            {
                label: 'Projects',
                href: '/projects'
            },
            {
                label: 'Start Project',
                href: '/start-project'
            },
            {
                label: 'Documentation',
                href: '#'
            }
        ],
        legal: [
            {
                label: 'Privacy Policy',
                href: '#'
            },
            {
                label: 'Terms of Service',
                href: '#'
            },
            {
                label: 'Cookie Policy',
                href: '#'
            },
            {
                label: 'GDPR',
                href: '#'
            }
        ]
    };
    const socialLinks = [
        {
            icon: Facebook,
            href: '#',
            label: 'Facebook'
        },
        {
            icon: Twitter,
            href: '#',
            label: 'Twitter'
        },
        {
            icon: Linkedin,
            href: '#',
            label: 'LinkedIn'
        },
        {
            icon: Instagram,
            href: '#',
            label: 'Instagram'
        },
        {
            icon: Github,
            href: '#',
            label: 'GitHub'
        }
    ];
    return /*#__PURE__*/ _jsx("footer", {
        className: "bg-gray-900 text-gray-300",
        children: /*#__PURE__*/ _jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12",
            children: [
                /*#__PURE__*/ _jsxs("div", {
                    className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12",
                    children: [
                        /*#__PURE__*/ _jsx("div", {
                            className: "col-span-2",
                            children: /*#__PURE__*/ _jsxs(motion.div, {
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
                                    duration: 0.6
                                },
                                children: [
                                    /*#__PURE__*/ _jsx(Link, {
                                        to: "/",
                                        className: "block mb-4",
                                        children: /*#__PURE__*/ _jsx("img", {
                                            src: logo,
                                            alt: "CleverByte Technologies",
                                            className: "h-10 w-auto"
                                        })
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "text-gray-400 mb-6 max-w-sm",
                                        children: "Transforming businesses with cutting-edge artificial intelligence solutions. Innovation that drives results."
                                    }),
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "flex gap-4",
                                        children: socialLinks.map((social, index)=>/*#__PURE__*/ _jsx(motion.a, {
                                                href: social.href,
                                                "aria-label": social.label,
                                                className: "w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 transition-all",
                                                whileHover: {
                                                    scale: 1.1
                                                },
                                                whileTap: {
                                                    scale: 0.9
                                                },
                                                children: /*#__PURE__*/ _jsx(social.icon, {
                                                    size: 18
                                                })
                                            }, index))
                                    })
                                ]
                            })
                        }),
                        /*#__PURE__*/ _jsxs(motion.div, {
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
                                delay: 0.1
                            },
                            children: [
                                /*#__PURE__*/ _jsx("h4", {
                                    className: "font-semibold text-white mb-4",
                                    children: "Company"
                                }),
                                /*#__PURE__*/ _jsx("ul", {
                                    className: "space-y-2",
                                    children: footerLinks.company.map((link, index)=>/*#__PURE__*/ _jsx("li", {
                                            children: /*#__PURE__*/ _jsx(Link, {
                                                to: link.href,
                                                className: "text-gray-400 hover:text-white transition-colors",
                                                children: link.label
                                            })
                                        }, index))
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsxs(motion.div, {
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
                                delay: 0.2
                            },
                            children: [
                                /*#__PURE__*/ _jsx("h4", {
                                    className: "font-semibold text-white mb-4",
                                    children: "Services"
                                }),
                                /*#__PURE__*/ _jsx("ul", {
                                    className: "space-y-2",
                                    children: footerLinks.services.map((link, index)=>/*#__PURE__*/ _jsx("li", {
                                            children: /*#__PURE__*/ _jsx(Link, {
                                                to: link.href,
                                                className: "text-gray-400 hover:text-white transition-colors",
                                                children: link.label
                                            })
                                        }, index))
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsxs(motion.div, {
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
                                delay: 0.3
                            },
                            children: [
                                /*#__PURE__*/ _jsx("h4", {
                                    className: "font-semibold text-white mb-4",
                                    children: "Resources"
                                }),
                                /*#__PURE__*/ _jsx("ul", {
                                    className: "space-y-2",
                                    children: footerLinks.resources.map((link, index)=>/*#__PURE__*/ _jsx("li", {
                                            children: /*#__PURE__*/ _jsx(Link, {
                                                to: link.href,
                                                className: "text-gray-400 hover:text-white transition-colors",
                                                children: link.label
                                            })
                                        }, index))
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsxs(motion.div, {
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
                                delay: 0.4
                            },
                            children: [
                                /*#__PURE__*/ _jsx("h4", {
                                    className: "font-semibold text-white mb-4",
                                    children: "Legal"
                                }),
                                /*#__PURE__*/ _jsx("ul", {
                                    className: "space-y-2",
                                    children: footerLinks.legal.map((link, index)=>/*#__PURE__*/ _jsx("li", {
                                            children: /*#__PURE__*/ _jsx(Link, {
                                                to: link.href,
                                                className: "text-gray-400 hover:text-white transition-colors",
                                                children: link.label
                                            })
                                        }, index))
                                })
                            ]
                        })
                    ]
                }),
                /*#__PURE__*/ _jsxs(motion.div, {
                    className: "pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4",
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
                        duration: 0.6,
                        delay: 0.5
                    },
                    children: [
                        /*#__PURE__*/ _jsxs("p", {
                            className: "text-gray-400 text-sm",
                            children: [
                                "© ",
                                currentYear,
                                " CleverByte Technologies. All rights reserved."
                            ]
                        }),
                        /*#__PURE__*/ _jsx("p", {
                            className: "text-gray-400 text-sm",
                            children: "Built with ❤️ for a smarter future"
                        })
                    ]
                })
            ]
        })
    });
}
