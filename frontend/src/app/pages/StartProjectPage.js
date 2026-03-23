import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Rocket, CheckCircle, Calendar, DollarSign, Users, Target, Zap, Shield, TrendingUp, ArrowRight } from 'lucide-react';
import { useStartProjectMutation } from '../api/apiSlice';
export function StartProjectPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        phone: '',
        projectType: '',
        budget: '',
        timeline: '',
        description: '',
        goals: []
    });
    const [currentStep, setCurrentStep] = useState(1);
    const [startProject] = useStartProjectMutation();
    const projectTypes = [
        {
            id: 'ml',
            label: 'Machine Learning',
            icon: TrendingUp
        },
        {
            id: 'chatbot',
            label: 'AI Chatbot',
            icon: Users
        },
        {
            id: 'analytics',
            label: 'Data Analytics',
            icon: Target
        },
        {
            id: 'automation',
            label: 'Process Automation',
            icon: Zap
        },
        {
            id: 'computer-vision',
            label: 'Computer Vision',
            icon: Shield
        },
        {
            id: 'custom',
            label: 'Custom Solution',
            icon: Rocket
        }
    ];
    const budgetRanges = [
        {
            id: 'small',
            label: '$10,000 - $25,000',
            range: 'Small Project'
        },
        {
            id: 'medium',
            label: '$25,000 - $50,000',
            range: 'Medium Project'
        },
        {
            id: 'large',
            label: '$50,000 - $100,000',
            range: 'Large Project'
        },
        {
            id: 'enterprise',
            label: '$100,000+',
            range: 'Enterprise Solution'
        }
    ];
    const timelines = [
        {
            id: '1-3',
            label: '1-3 months',
            icon: Calendar
        },
        {
            id: '3-6',
            label: '3-6 months',
            icon: Calendar
        },
        {
            id: '6-12',
            label: '6-12 months',
            icon: Calendar
        },
        {
            id: '12+',
            label: '12+ months',
            icon: Calendar
        }
    ];
    const goals = [
        'Increase operational efficiency',
        'Reduce costs',
        'Improve customer experience',
        'Automate processes',
        'Gain data insights',
        'Scale business operations'
    ];
    const handleInputChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const toggleGoal = (goal)=>{
        setFormData({
            ...formData,
            goals: formData.goals.includes(goal) ? formData.goals.filter((g)=>g !== goal) : [
                ...formData.goals,
                goal
            ]
        });
    };
    const handleSubmit = async (e)=>{
        e.preventDefault();
        try {
            await startProject(formData).unwrap();
            alert('Thank you! We will contact you shortly to discuss your project.');
        } catch (error) {
            console.error('Project submission failed:', error);
            alert('Sorry, something went wrong. Please try again.');
        }
    };
    const steps = [
        {
            number: 1,
            title: 'Project Details'
        },
        {
            number: 2,
            title: 'Budget & Timeline'
        },
        {
            number: 3,
            title: 'Goals & Contact'
        }
    ];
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
                            /*#__PURE__*/ _jsxs("div", {
                                className: "inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white mb-6",
                                children: [
                                    /*#__PURE__*/ _jsx(Rocket, {
                                        size: 20
                                    }),
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "text-sm font-semibold",
                                        children: "Let's Build Something Amazing"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("h1", {
                                className: "text-5xl md:text-6xl font-bold text-white mb-6",
                                children: "Start Your AI Project"
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                className: "text-xl text-blue-100 max-w-3xl mx-auto",
                                children: "Transform your business with cutting-edge AI solutions. Tell us about your project, and we'll help you turn your vision into reality."
                            })
                        ]
                    })
                })
            }),
            /*#__PURE__*/ _jsx("section", {
                className: "py-16 bg-gray-900",
                children: /*#__PURE__*/ _jsx("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ _jsx("div", {
                        className: "grid md:grid-cols-3 gap-8",
                        children: [
                            {
                                icon: Shield,
                                title: 'Proven Expertise',
                                description: '50+ successful AI projects delivered across industries'
                            },
                            {
                                icon: Zap,
                                title: 'Fast Implementation',
                                description: 'Agile methodology ensures quick deployment and results'
                            },
                            {
                                icon: TrendingUp,
                                title: 'Measurable ROI',
                                description: 'Average 40% improvement in business metrics'
                            }
                        ].map((item, index)=>/*#__PURE__*/ _jsxs(motion.div, {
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
                                    duration: 0.5,
                                    delay: index * 0.1
                                },
                                className: "bg-gray-800 border border-gray-700 p-6 rounded-xl shadow-sm text-center",
                                children: [
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full mb-4",
                                        children: /*#__PURE__*/ _jsx(item.icon, {
                                            className: "text-white",
                                            size: 28
                                        })
                                    }),
                                    /*#__PURE__*/ _jsx("h3", {
                                        className: "text-xl font-bold text-white mb-2",
                                        children: item.title
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "text-gray-400",
                                        children: item.description
                                    })
                                ]
                            }, index))
                    })
                })
            }),
            /*#__PURE__*/ _jsx("section", {
                className: "py-20 bg-gray-950",
                children: /*#__PURE__*/ _jsxs("div", {
                    className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ _jsx("div", {
                            className: "mb-12",
                            children: /*#__PURE__*/ _jsx("div", {
                                className: "flex items-center justify-between",
                                children: steps.map((step, index)=>/*#__PURE__*/ _jsxs("div", {
                                        className: "flex-1 flex items-center",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: `w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${currentStep >= step.number ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white' : 'bg-gray-800 text-gray-500 border border-gray-700'}`,
                                                        children: currentStep > step.number ? /*#__PURE__*/ _jsx(CheckCircle, {
                                                            size: 20
                                                        }) : step.number
                                                    }),
                                                    /*#__PURE__*/ _jsx("span", {
                                                        className: `ml-3 font-medium hidden sm:inline ${currentStep >= step.number ? 'text-white' : 'text-gray-500'}`,
                                                        children: step.title
                                                    })
                                                ]
                                            }),
                                            index < steps.length - 1 && /*#__PURE__*/ _jsx("div", {
                                                className: `flex-1 h-1 mx-4 rounded ${currentStep > step.number ? 'bg-gradient-to-r from-blue-600 to-cyan-500' : 'bg-gray-800'}`
                                            })
                                        ]
                                    }, step.number))
                            })
                        }),
                        /*#__PURE__*/ _jsxs("form", {
                            onSubmit: handleSubmit,
                            children: [
                                currentStep === 1 && /*#__PURE__*/ _jsxs(motion.div, {
                                    initial: {
                                        opacity: 0,
                                        x: 20
                                    },
                                    animate: {
                                        opacity: 1,
                                        x: 0
                                    },
                                    transition: {
                                        duration: 0.4
                                    },
                                    className: "space-y-8",
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("h2", {
                                                    className: "text-3xl font-bold text-white mb-6",
                                                    children: "What type of project do you need?"
                                                }),
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "grid sm:grid-cols-2 md:grid-cols-3 gap-4",
                                                    children: projectTypes.map((type)=>/*#__PURE__*/ _jsxs("button", {
                                                            type: "button",
                                                            onClick: ()=>setFormData({
                                                                    ...formData,
                                                                    projectType: type.id
                                                                }),
                                                            className: `p-6 rounded-xl border-2 transition-all text-left ${formData.projectType === type.id ? 'border-blue-600 bg-blue-950/50' : 'border-gray-700 bg-gray-800 hover:border-blue-600/50'}`,
                                                            children: [
                                                                /*#__PURE__*/ _jsx(type.icon, {
                                                                    className: `mb-3 ${formData.projectType === type.id ? 'text-blue-400' : 'text-gray-400'}`,
                                                                    size: 28
                                                                }),
                                                                /*#__PURE__*/ _jsx("h3", {
                                                                    className: "font-semibold text-white",
                                                                    children: type.label
                                                                })
                                                            ]
                                                        }, type.id))
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Describe your project"
                                                }),
                                                /*#__PURE__*/ _jsx("textarea", {
                                                    name: "description",
                                                    value: formData.description,
                                                    onChange: handleInputChange,
                                                    rows: 6,
                                                    placeholder: "Tell us about your project, challenges you're facing, and what you hope to achieve...",
                                                    className: "w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent",
                                                    required: true
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                currentStep === 2 && /*#__PURE__*/ _jsxs(motion.div, {
                                    initial: {
                                        opacity: 0,
                                        x: 20
                                    },
                                    animate: {
                                        opacity: 1,
                                        x: 0
                                    },
                                    transition: {
                                        duration: 0.4
                                    },
                                    className: "space-y-8",
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("h2", {
                                                    className: "text-3xl font-bold text-white mb-2",
                                                    children: "Budget Range"
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-gray-400 mb-6",
                                                    children: "Select your estimated project budget"
                                                }),
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "grid sm:grid-cols-2 gap-4",
                                                    children: budgetRanges.map((budget)=>/*#__PURE__*/ _jsxs("button", {
                                                            type: "button",
                                                            onClick: ()=>setFormData({
                                                                    ...formData,
                                                                    budget: budget.id
                                                                }),
                                                            className: `p-6 rounded-xl border-2 transition-all text-left ${formData.budget === budget.id ? 'border-blue-600 bg-blue-950/50' : 'border-gray-700 bg-gray-800 hover:border-blue-600/50'}`,
                                                            children: [
                                                                /*#__PURE__*/ _jsx(DollarSign, {
                                                                    className: `mb-2 ${formData.budget === budget.id ? 'text-blue-400' : 'text-gray-400'}`,
                                                                    size: 24
                                                                }),
                                                                /*#__PURE__*/ _jsx("h3", {
                                                                    className: "font-semibold text-white mb-1",
                                                                    children: budget.label
                                                                }),
                                                                /*#__PURE__*/ _jsx("p", {
                                                                    className: "text-sm text-gray-400",
                                                                    children: budget.range
                                                                })
                                                            ]
                                                        }, budget.id))
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("h2", {
                                                    className: "text-3xl font-bold text-white mb-2",
                                                    children: "Project Timeline"
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-gray-400 mb-6",
                                                    children: "When do you need this completed?"
                                                }),
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "grid sm:grid-cols-2 md:grid-cols-4 gap-4",
                                                    children: timelines.map((timeline)=>/*#__PURE__*/ _jsxs("button", {
                                                            type: "button",
                                                            onClick: ()=>setFormData({
                                                                    ...formData,
                                                                    timeline: timeline.id
                                                                }),
                                                            className: `p-6 rounded-xl border-2 transition-all text-center ${formData.timeline === timeline.id ? 'border-blue-600 bg-blue-950/50' : 'border-gray-700 bg-gray-800 hover:border-blue-600/50'}`,
                                                            children: [
                                                                /*#__PURE__*/ _jsx(Calendar, {
                                                                    className: `mx-auto mb-2 ${formData.timeline === timeline.id ? 'text-blue-400' : 'text-gray-400'}`,
                                                                    size: 24
                                                                }),
                                                                /*#__PURE__*/ _jsx("p", {
                                                                    className: "font-semibold text-white",
                                                                    children: timeline.label
                                                                })
                                                            ]
                                                        }, timeline.id))
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                currentStep === 3 && /*#__PURE__*/ _jsxs(motion.div, {
                                    initial: {
                                        opacity: 0,
                                        x: 20
                                    },
                                    animate: {
                                        opacity: 1,
                                        x: 0
                                    },
                                    transition: {
                                        duration: 0.4
                                    },
                                    className: "space-y-8",
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("h2", {
                                                    className: "text-3xl font-bold text-white mb-2",
                                                    children: "Project Goals"
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-gray-400 mb-6",
                                                    children: "Select all that apply"
                                                }),
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "grid sm:grid-cols-2 gap-3",
                                                    children: goals.map((goal)=>/*#__PURE__*/ _jsxs("button", {
                                                            type: "button",
                                                            onClick: ()=>toggleGoal(goal),
                                                            className: `p-4 rounded-lg border-2 transition-all text-left flex items-center gap-3 ${formData.goals.includes(goal) ? 'border-blue-600 bg-blue-950/50' : 'border-gray-700 bg-gray-800 hover:border-blue-600/50'}`,
                                                            children: [
                                                                /*#__PURE__*/ _jsx("div", {
                                                                    className: `w-5 h-5 rounded flex items-center justify-center ${formData.goals.includes(goal) ? 'bg-blue-600' : 'bg-gray-700'}`,
                                                                    children: formData.goals.includes(goal) && /*#__PURE__*/ _jsx(CheckCircle, {
                                                                        className: "text-white",
                                                                        size: 14
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ _jsx("span", {
                                                                    className: "text-white",
                                                                    children: goal
                                                                })
                                                            ]
                                                        }, goal))
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: "grid sm:grid-cols-2 gap-6",
                                            children: [
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("label", {
                                                            className: "block text-sm font-semibold text-white mb-2",
                                                            children: "Full Name *"
                                                        }),
                                                        /*#__PURE__*/ _jsx("input", {
                                                            type: "text",
                                                            name: "name",
                                                            value: formData.name,
                                                            onChange: handleInputChange,
                                                            placeholder: "John Doe",
                                                            className: "w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent",
                                                            required: true
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("label", {
                                                            className: "block text-sm font-semibold text-white mb-2",
                                                            children: "Email *"
                                                        }),
                                                        /*#__PURE__*/ _jsx("input", {
                                                            type: "email",
                                                            name: "email",
                                                            value: formData.email,
                                                            onChange: handleInputChange,
                                                            placeholder: "john@company.com",
                                                            className: "w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent",
                                                            required: true
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("label", {
                                                            className: "block text-sm font-semibold text-white mb-2",
                                                            children: "Company"
                                                        }),
                                                        /*#__PURE__*/ _jsx("input", {
                                                            type: "text",
                                                            name: "company",
                                                            value: formData.company,
                                                            onChange: handleInputChange,
                                                            placeholder: "Your Company",
                                                            className: "w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("label", {
                                                            className: "block text-sm font-semibold text-white mb-2",
                                                            children: "Phone Number"
                                                        }),
                                                        /*#__PURE__*/ _jsx("input", {
                                                            type: "tel",
                                                            name: "phone",
                                                            value: formData.phone,
                                                            onChange: handleInputChange,
                                                            placeholder: "+1 (555) 123-4567",
                                                            className: "w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "flex justify-between mt-12",
                                    children: [
                                        currentStep > 1 && /*#__PURE__*/ _jsx("button", {
                                            type: "button",
                                            onClick: ()=>setCurrentStep(currentStep - 1),
                                            className: "px-8 py-3 bg-gray-800 border border-gray-700 text-gray-300 rounded-full font-semibold hover:bg-gray-700 transition-colors",
                                            children: "Previous"
                                        }),
                                        currentStep < 3 ? /*#__PURE__*/ _jsxs("button", {
                                            type: "button",
                                            onClick: ()=>setCurrentStep(currentStep + 1),
                                            className: "ml-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold hover:shadow-lg transition-all flex items-center gap-2",
                                            children: [
                                                "Next",
                                                /*#__PURE__*/ _jsx(ArrowRight, {
                                                    size: 20
                                                })
                                            ]
                                        }) : /*#__PURE__*/ _jsxs("button", {
                                            type: "submit",
                                            className: "ml-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-semibold hover:shadow-lg transition-all flex items-center gap-2",
                                            children: [
                                                "Submit Project",
                                                /*#__PURE__*/ _jsx(Rocket, {
                                                    size: 20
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
                className: "py-16 bg-gray-900",
                children: /*#__PURE__*/ _jsx("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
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
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ _jsx("h2", {
                                className: "text-3xl font-bold text-white mb-12",
                                children: "What Happens Next?"
                            }),
                            /*#__PURE__*/ _jsx("div", {
                                className: "grid md:grid-cols-3 gap-8",
                                children: [
                                    {
                                        step: '1',
                                        title: 'Discovery Call',
                                        description: "We'll schedule a call within 24 hours to discuss your project in detail"
                                    },
                                    {
                                        step: '2',
                                        title: 'Custom Proposal',
                                        description: 'Receive a tailored proposal with timeline, costs, and technical approach'
                                    },
                                    {
                                        step: '3',
                                        title: 'Project Kickoff',
                                        description: 'Once approved, we begin development with regular updates and milestones'
                                    }
                                ].map((item, index)=>/*#__PURE__*/ _jsxs(motion.div, {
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
                                            duration: 0.5,
                                            delay: index * 0.1
                                        },
                                        className: "bg-gray-800 border border-gray-700 p-8 rounded-xl shadow-sm",
                                        children: [
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full text-white text-2xl font-bold mb-4",
                                                children: item.step
                                            }),
                                            /*#__PURE__*/ _jsx("h3", {
                                                className: "text-xl font-bold text-white mb-3",
                                                children: item.title
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "text-gray-400",
                                                children: item.description
                                            })
                                        ]
                                    }, index))
                            })
                        ]
                    })
                })
            }),
            /*#__PURE__*/ _jsx(Footer, {})
        ]
    });
}
