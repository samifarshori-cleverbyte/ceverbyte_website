import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router';
import { LayoutDashboard, Users, FileText, Briefcase, Mail, Settings, LogOut, Menu, X, Search, Bell, ChevronDown, Eye, Edit, Trash2, Plus, Save, Building2 } from 'lucide-react';
export function AdminPage() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    // Sample Data with state management
    const [blogPosts, setBlogPosts] = useState([
        {
            id: 1,
            title: 'The Future of AI in Healthcare',
            excerpt: 'Exploring AI innovations...',
            author: 'Dr. Sarah Johnson',
            date: '2026-03-08',
            category: 'Healthcare',
            image: '',
            status: 'Published'
        },
        {
            id: 2,
            title: 'Machine Learning Best Practices',
            excerpt: 'A comprehensive guide...',
            author: 'Michael Chen',
            date: '2026-03-05',
            category: 'Machine Learning',
            image: '',
            status: 'Published'
        },
        {
            id: 3,
            title: 'Understanding NLP in 2026',
            excerpt: 'Latest advancements...',
            author: 'Emily Rodriguez',
            date: '2026-03-02',
            category: 'NLP',
            image: '',
            status: 'Draft'
        }
    ]);
    const [projects, setProjects] = useState([
        {
            id: 1,
            title: 'Healthcare AI Diagnosis',
            client: 'MediCare Corp',
            category: 'Healthcare',
            status: 'In Progress',
            description: 'AI-powered diagnostic system',
            date: '2026-03-08'
        },
        {
            id: 2,
            title: 'Retail Analytics Platform',
            client: 'ShopSmart Inc',
            category: 'E-Commerce',
            status: 'Completed',
            description: 'Predictive analytics solution',
            date: '2026-03-05'
        },
        {
            id: 3,
            title: 'Smart Manufacturing',
            client: 'TechFactory Ltd',
            category: 'Manufacturing',
            status: 'In Progress',
            description: 'IoT and AI integration',
            date: '2026-03-01'
        },
        {
            id: 4,
            title: 'Financial Fraud Detection',
            client: 'SecureBank',
            category: 'Finance',
            status: 'Review',
            description: 'Real-time fraud detection',
            date: '2026-02-28'
        }
    ]);
    const [teamMembers, setTeamMembers] = useState([
        {
            id: 1,
            name: 'Sarah Johnson',
            role: 'CEO & Co-Founder',
            email: 'sarah@cleverbyte.com',
            image: ''
        },
        {
            id: 2,
            name: 'Michael Chen',
            role: 'CTO & Co-Founder',
            email: 'michael@cleverbyte.com',
            image: ''
        },
        {
            id: 3,
            name: 'Emily Rodriguez',
            role: 'Head of AI Research',
            email: 'emily@cleverbyte.com',
            image: ''
        },
        {
            id: 4,
            name: 'David Kim',
            role: 'Lead Data Scientist',
            email: 'david@cleverbyte.com',
            image: ''
        }
    ]);
    const [jobOpenings, setJobOpenings] = useState([
        {
            id: 1,
            title: 'Senior Machine Learning Engineer',
            department: 'Engineering',
            location: 'San Francisco, CA',
            type: 'Full-time',
            salary: '$150k - $200k',
            status: 'Open'
        },
        {
            id: 2,
            title: 'AI Research Scientist',
            department: 'Research',
            location: 'Remote',
            type: 'Full-time',
            salary: '$160k - $220k',
            status: 'Open'
        },
        {
            id: 3,
            title: 'Data Scientist',
            department: 'Analytics',
            location: 'San Francisco, CA',
            type: 'Full-time',
            salary: '$120k - $160k',
            status: 'Open'
        },
        {
            id: 4,
            title: 'Product Manager - AI Solutions',
            department: 'Product',
            location: 'San Francisco, CA',
            type: 'Full-time',
            salary: '$140k - $180k',
            status: 'Closed'
        }
    ]);
    const [inquiries, setInquiries] = useState([
        {
            id: 1,
            name: 'John Smith',
            email: 'john@company.com',
            company: 'Tech Corp',
            subject: 'AI Consultation',
            message: 'Interested in AI solutions...',
            date: '2026-03-10',
            status: 'New'
        },
        {
            id: 2,
            name: 'Sarah Johnson',
            email: 'sarah@business.com',
            company: 'Business Inc',
            subject: 'Project Quote',
            message: 'Need a quote for ML project...',
            date: '2026-03-09',
            status: 'Read'
        },
        {
            id: 3,
            name: 'Mike Chen',
            email: 'mike@startup.com',
            company: 'Startup Co',
            subject: 'Partnership',
            message: 'Exploring partnership opportunities...',
            date: '2026-03-08',
            status: 'Replied'
        }
    ]);
    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        navigate('/admin-login');
    };
    const menuItems = [
        {
            id: 'dashboard',
            label: 'Dashboard',
            icon: LayoutDashboard
        },
        {
            id: 'projects',
            label: 'Projects',
            icon: Briefcase
        },
        {
            id: 'blog',
            label: 'Blog Posts',
            icon: FileText
        },
        {
            id: 'team',
            label: 'Team Members',
            icon: Users
        },
        {
            id: 'careers',
            label: 'Job Openings',
            icon: Building2
        },
        {
            id: 'inquiries',
            label: 'Inquiries',
            icon: Mail
        },
        {
            id: 'settings',
            label: 'Settings',
            icon: Settings
        }
    ];
    const stats = [
        {
            label: 'Total Projects',
            value: projects.length.toString(),
            change: '+12%',
            icon: Briefcase
        },
        {
            label: 'Blog Posts',
            value: blogPosts.length.toString(),
            change: '+8%',
            icon: FileText
        },
        {
            label: 'Team Members',
            value: teamMembers.length.toString(),
            change: '+15%',
            icon: Users
        },
        {
            label: 'New Inquiries',
            value: inquiries.filter((i)=>i.status === 'New').length.toString(),
            change: '+23%',
            icon: Mail
        }
    ];
    const getStatusColor = (status)=>{
        switch(status){
            case 'Completed':
            case 'Published':
            case 'Open':
            case 'Replied':
                return 'bg-green-500/20 text-green-400 border border-green-500/30';
            case 'In Progress':
            case 'Draft':
            case 'Read':
                return 'bg-blue-500/20 text-blue-400 border border-blue-500/30';
            case 'Review':
            case 'New':
                return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30';
            case 'Closed':
                return 'bg-gray-500/20 text-gray-400 border border-gray-500/30';
            default:
                return 'bg-gray-500/20 text-gray-400 border border-gray-500/30';
        }
    };
    // CRUD Operations
    const handleDelete = (id, type)=>{
        if (!confirm('Are you sure you want to delete this item?')) return;
        switch(type){
            case 'blog':
                setBlogPosts(blogPosts.filter((p)=>p.id !== id));
                break;
            case 'project':
                setProjects(projects.filter((p)=>p.id !== id));
                break;
            case 'team':
                setTeamMembers(teamMembers.filter((m)=>m.id !== id));
                break;
            case 'career':
                setJobOpenings(jobOpenings.filter((j)=>j.id !== id));
                break;
            case 'inquiry':
                setInquiries(inquiries.filter((i)=>i.id !== id));
                break;
        }
    };
    const handleEdit = (item, type)=>{
        setEditingItem({
            ...item,
            type
        });
        setShowModal(true);
    };
    const handleAdd = (type)=>{
        setEditingItem({
            type,
            id: Date.now()
        });
        setShowModal(true);
    };
    const handleSave = ()=>{
        if (!editingItem) return;
        const isNew = !editingItem.id || editingItem.id > 1000000;
        switch(editingItem.type){
            case 'blog':
                if (isNew) {
                    setBlogPosts([
                        ...blogPosts,
                        editingItem
                    ]);
                } else {
                    setBlogPosts(blogPosts.map((p)=>p.id === editingItem.id ? editingItem : p));
                }
                break;
            case 'project':
                if (isNew) {
                    setProjects([
                        ...projects,
                        editingItem
                    ]);
                } else {
                    setProjects(projects.map((p)=>p.id === editingItem.id ? editingItem : p));
                }
                break;
            case 'team':
                if (isNew) {
                    setTeamMembers([
                        ...teamMembers,
                        editingItem
                    ]);
                } else {
                    setTeamMembers(teamMembers.map((m)=>m.id === editingItem.id ? editingItem : m));
                }
                break;
            case 'career':
                if (isNew) {
                    setJobOpenings([
                        ...jobOpenings,
                        editingItem
                    ]);
                } else {
                    setJobOpenings(jobOpenings.map((j)=>j.id === editingItem.id ? editingItem : j));
                }
                break;
        }
        setShowModal(false);
        setEditingItem(null);
    };
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen bg-gray-900 flex",
        children: [
            /*#__PURE__*/ _jsxs(motion.aside, {
                initial: false,
                animate: {
                    width: isSidebarOpen ? 256 : 80
                },
                className: "bg-gradient-to-b from-gray-950 to-gray-900 text-white fixed h-screen overflow-hidden z-20 border-r border-gray-800",
                children: [
                    /*#__PURE__*/ _jsxs("div", {
                        className: "p-6 flex items-center justify-between",
                        children: [
                            isSidebarOpen && /*#__PURE__*/ _jsx(Link, {
                                to: "/",
                                className: "flex items-center gap-2",
                                children: /*#__PURE__*/ _jsx("span", {
                                    className: "text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
                                    children: "CleverByte"
                                })
                            }),
                            /*#__PURE__*/ _jsx("button", {
                                onClick: ()=>setIsSidebarOpen(!isSidebarOpen),
                                className: "p-2 hover:bg-white/10 rounded-lg transition-colors",
                                children: isSidebarOpen ? /*#__PURE__*/ _jsx(X, {
                                    size: 20
                                }) : /*#__PURE__*/ _jsx(Menu, {
                                    size: 20
                                })
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("nav", {
                        className: "mt-8 px-4",
                        children: menuItems.map((item)=>{
                            const Icon = item.icon;
                            return /*#__PURE__*/ _jsxs("button", {
                                onClick: ()=>setActiveTab(item.id),
                                className: `w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${activeTab === item.id ? 'bg-white/20 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`,
                                children: [
                                    /*#__PURE__*/ _jsx(Icon, {
                                        size: 20
                                    }),
                                    isSidebarOpen && /*#__PURE__*/ _jsx("span", {
                                        className: "font-medium",
                                        children: item.label
                                    })
                                ]
                            }, item.id);
                        })
                    }),
                    /*#__PURE__*/ _jsx("div", {
                        className: "absolute bottom-0 w-full p-4 border-t border-white/10",
                        children: /*#__PURE__*/ _jsxs("button", {
                            type: "button",
                            onClick: handleLogout,
                            className: "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-white/10 hover:text-white transition-all",
                            children: [
                                /*#__PURE__*/ _jsx(LogOut, {
                                    size: 20
                                }),
                                isSidebarOpen && /*#__PURE__*/ _jsx("span", {
                                    className: "font-medium",
                                    children: "Log out"
                                })
                            ]
                        })
                    })
                ]
            }),
            /*#__PURE__*/ _jsxs("div", {
                className: `flex-1 transition-all ${isSidebarOpen ? 'ml-64' : 'ml-20'}`,
                children: [
                    /*#__PURE__*/ _jsx("header", {
                        className: "bg-gray-800 border-b border-gray-700 px-8 py-4 sticky top-0 z-10",
                        children: /*#__PURE__*/ _jsxs("div", {
                            className: "flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ _jsx("div", {
                                    className: "flex-1 max-w-md",
                                    children: /*#__PURE__*/ _jsxs("div", {
                                        className: "relative",
                                        children: [
                                            /*#__PURE__*/ _jsx(Search, {
                                                className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400",
                                                size: 20
                                            }),
                                            /*#__PURE__*/ _jsx("input", {
                                                type: "text",
                                                placeholder: "Search...",
                                                className: "w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            })
                                        ]
                                    })
                                }),
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "flex items-center gap-4",
                                    children: [
                                        /*#__PURE__*/ _jsxs("button", {
                                            className: "relative p-2 hover:bg-gray-700 rounded-lg transition-colors",
                                            children: [
                                                /*#__PURE__*/ _jsx(Bell, {
                                                    size: 20,
                                                    className: "text-gray-300"
                                                }),
                                                /*#__PURE__*/ _jsx("span", {
                                                    className: "absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: "flex items-center gap-3 pl-4 border-l border-gray-700",
                                            children: [
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold",
                                                    children: "AD"
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "text-sm font-semibold text-white",
                                                            children: "Admin User"
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "text-xs text-gray-400",
                                                            children: "Administrator"
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsx(ChevronDown, {
                                                    size: 16,
                                                    className: "text-gray-400"
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ _jsxs("main", {
                        className: "p-8",
                        children: [
                            activeTab === 'dashboard' && /*#__PURE__*/ _jsxs(motion.div, {
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.4
                                },
                                children: [
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mb-8",
                                        children: [
                                            /*#__PURE__*/ _jsx("h1", {
                                                className: "text-3xl font-bold text-white mb-2",
                                                children: "Dashboard"
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "text-gray-400",
                                                children: "Welcome back! Here's an overview of your content."
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8",
                                        children: stats.map((stat, index)=>{
                                            const Icon = stat.icon;
                                            return /*#__PURE__*/ _jsxs(motion.div, {
                                                initial: {
                                                    opacity: 0,
                                                    y: 20
                                                },
                                                animate: {
                                                    opacity: 1,
                                                    y: 0
                                                },
                                                transition: {
                                                    duration: 0.4,
                                                    delay: index * 0.1
                                                },
                                                className: "bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-700",
                                                children: [
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "flex items-center justify-between mb-4",
                                                        children: [
                                                            /*#__PURE__*/ _jsx("div", {
                                                                className: "p-3 bg-blue-500/20 rounded-lg",
                                                                children: /*#__PURE__*/ _jsx(Icon, {
                                                                    size: 24,
                                                                    className: "text-blue-400"
                                                                })
                                                            }),
                                                            /*#__PURE__*/ _jsx("span", {
                                                                className: "text-sm font-semibold text-green-400",
                                                                children: stat.change
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "text-2xl font-bold text-white mb-1",
                                                        children: stat.value
                                                    }),
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "text-sm text-gray-400",
                                                        children: stat.label
                                                    })
                                                ]
                                            }, index);
                                        })
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "bg-gray-800 rounded-xl shadow-sm border border-gray-700",
                                                children: [
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "p-6 border-b border-gray-700 flex items-center justify-between",
                                                        children: [
                                                            /*#__PURE__*/ _jsx("h2", {
                                                                className: "text-lg font-bold text-white",
                                                                children: "Recent Projects"
                                                            }),
                                                            /*#__PURE__*/ _jsx("button", {
                                                                onClick: ()=>setActiveTab('projects'),
                                                                className: "text-sm text-blue-400 hover:text-blue-300 font-semibold",
                                                                children: "View All"
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "divide-y divide-gray-700",
                                                        children: projects.slice(0, 4).map((project)=>/*#__PURE__*/ _jsx("div", {
                                                                className: "p-6 hover:bg-gray-750 transition-colors",
                                                                children: /*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-start justify-between mb-2",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsxs("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ _jsx("h3", {
                                                                                    className: "font-semibold text-white mb-1",
                                                                                    children: project.title
                                                                                }),
                                                                                /*#__PURE__*/ _jsx("p", {
                                                                                    className: "text-sm text-gray-400",
                                                                                    children: project.client
                                                                                })
                                                                            ]
                                                                        }),
                                                                        /*#__PURE__*/ _jsx("span", {
                                                                            className: `px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(project.status)}`,
                                                                            children: project.status
                                                                        })
                                                                    ]
                                                                })
                                                            }, project.id))
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "bg-gray-800 rounded-xl shadow-sm border border-gray-700",
                                                children: [
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "p-6 border-b border-gray-700 flex items-center justify-between",
                                                        children: [
                                                            /*#__PURE__*/ _jsx("h2", {
                                                                className: "text-lg font-bold text-white",
                                                                children: "Recent Inquiries"
                                                            }),
                                                            /*#__PURE__*/ _jsx("button", {
                                                                onClick: ()=>setActiveTab('inquiries'),
                                                                className: "text-sm text-blue-400 hover:text-blue-300 font-semibold",
                                                                children: "View All"
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "divide-y divide-gray-700",
                                                        children: inquiries.slice(0, 4).map((inquiry)=>/*#__PURE__*/ _jsx("div", {
                                                                className: "p-6 hover:bg-gray-750 transition-colors",
                                                                children: /*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-start justify-between mb-2",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsxs("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ _jsx("h3", {
                                                                                    className: "font-semibold text-white mb-1",
                                                                                    children: inquiry.name
                                                                                }),
                                                                                /*#__PURE__*/ _jsx("p", {
                                                                                    className: "text-sm text-gray-400 mb-1",
                                                                                    children: inquiry.email
                                                                                }),
                                                                                /*#__PURE__*/ _jsx("p", {
                                                                                    className: "text-sm font-medium text-gray-300",
                                                                                    children: inquiry.subject
                                                                                })
                                                                            ]
                                                                        }),
                                                                        /*#__PURE__*/ _jsx("span", {
                                                                            className: `px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(inquiry.status)}`,
                                                                            children: inquiry.status
                                                                        })
                                                                    ]
                                                                })
                                                            }, inquiry.id))
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            }),
                            activeTab === 'blog' && /*#__PURE__*/ _jsxs(motion.div, {
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.4
                                },
                                children: [
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "flex items-center justify-between mb-6",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                children: [
                                                    /*#__PURE__*/ _jsx("h1", {
                                                        className: "text-2xl font-bold text-white mb-2",
                                                        children: "Blog Posts"
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        className: "text-gray-400",
                                                        children: "Manage your blog content"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("button", {
                                                onClick: ()=>handleAdd('blog'),
                                                className: "px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Plus, {
                                                        size: 20
                                                    }),
                                                    "Add New Post"
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "bg-gray-800 rounded-xl border border-gray-700 overflow-hidden",
                                        children: /*#__PURE__*/ _jsxs("table", {
                                            className: "w-full",
                                            children: [
                                                /*#__PURE__*/ _jsx("thead", {
                                                    className: "bg-gray-900 border-b border-gray-700",
                                                    children: /*#__PURE__*/ _jsxs("tr", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx("th", {
                                                                className: "px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase",
                                                                children: "Title"
                                                            }),
                                                            /*#__PURE__*/ _jsx("th", {
                                                                className: "px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase",
                                                                children: "Author"
                                                            }),
                                                            /*#__PURE__*/ _jsx("th", {
                                                                className: "px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase",
                                                                children: "Category"
                                                            }),
                                                            /*#__PURE__*/ _jsx("th", {
                                                                className: "px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase",
                                                                children: "Date"
                                                            }),
                                                            /*#__PURE__*/ _jsx("th", {
                                                                className: "px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase",
                                                                children: "Status"
                                                            }),
                                                            /*#__PURE__*/ _jsx("th", {
                                                                className: "px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase",
                                                                children: "Actions"
                                                            })
                                                        ]
                                                    })
                                                }),
                                                /*#__PURE__*/ _jsx("tbody", {
                                                    className: "divide-y divide-gray-700",
                                                    children: blogPosts.map((post)=>/*#__PURE__*/ _jsxs("tr", {
                                                            className: "hover:bg-gray-750 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ _jsxs("td", {
                                                                    className: "px-6 py-4",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx("div", {
                                                                            className: "text-sm font-medium text-white",
                                                                            children: post.title
                                                                        }),
                                                                        /*#__PURE__*/ _jsxs("div", {
                                                                            className: "text-xs text-gray-400 mt-1",
                                                                            children: [
                                                                                post.excerpt.substring(0, 50),
                                                                                "..."
                                                                            ]
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ _jsx("td", {
                                                                    className: "px-6 py-4 text-sm text-gray-300",
                                                                    children: post.author
                                                                }),
                                                                /*#__PURE__*/ _jsx("td", {
                                                                    className: "px-6 py-4 text-sm text-gray-300",
                                                                    children: post.category
                                                                }),
                                                                /*#__PURE__*/ _jsx("td", {
                                                                    className: "px-6 py-4 text-sm text-gray-300",
                                                                    children: post.date
                                                                }),
                                                                /*#__PURE__*/ _jsx("td", {
                                                                    className: "px-6 py-4",
                                                                    children: /*#__PURE__*/ _jsx("span", {
                                                                        className: `px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(post.status)}`,
                                                                        children: post.status
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ _jsx("td", {
                                                                    className: "px-6 py-4 text-right",
                                                                    children: /*#__PURE__*/ _jsxs("div", {
                                                                        className: "flex gap-2 justify-end",
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx("button", {
                                                                                onClick: ()=>handleEdit(post, 'blog'),
                                                                                className: "p-2 hover:bg-gray-700 rounded transition-colors",
                                                                                children: /*#__PURE__*/ _jsx(Edit, {
                                                                                    size: 16,
                                                                                    className: "text-blue-400"
                                                                                })
                                                                            }),
                                                                            /*#__PURE__*/ _jsx("button", {
                                                                                onClick: ()=>handleDelete(post.id, 'blog'),
                                                                                className: "p-2 hover:bg-gray-700 rounded transition-colors",
                                                                                children: /*#__PURE__*/ _jsx(Trash2, {
                                                                                    size: 16,
                                                                                    className: "text-red-400"
                                                                                })
                                                                            })
                                                                        ]
                                                                    })
                                                                })
                                                            ]
                                                        }, post.id))
                                                })
                                            ]
                                        })
                                    })
                                ]
                            }),
                            activeTab === 'projects' && /*#__PURE__*/ _jsxs(motion.div, {
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.4
                                },
                                children: [
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "flex items-center justify-between mb-6",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                children: [
                                                    /*#__PURE__*/ _jsx("h1", {
                                                        className: "text-2xl font-bold text-white mb-2",
                                                        children: "Projects"
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        className: "text-gray-400",
                                                        children: "Manage your project portfolio"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("button", {
                                                onClick: ()=>handleAdd('project'),
                                                className: "px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Plus, {
                                                        size: 20
                                                    }),
                                                    "Add New Project"
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "bg-gray-800 rounded-xl border border-gray-700 overflow-hidden",
                                        children: /*#__PURE__*/ _jsxs("table", {
                                            className: "w-full",
                                            children: [
                                                /*#__PURE__*/ _jsx("thead", {
                                                    className: "bg-gray-900 border-b border-gray-700",
                                                    children: /*#__PURE__*/ _jsxs("tr", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx("th", {
                                                                className: "px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase",
                                                                children: "Project Name"
                                                            }),
                                                            /*#__PURE__*/ _jsx("th", {
                                                                className: "px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase",
                                                                children: "Client"
                                                            }),
                                                            /*#__PURE__*/ _jsx("th", {
                                                                className: "px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase",
                                                                children: "Category"
                                                            }),
                                                            /*#__PURE__*/ _jsx("th", {
                                                                className: "px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase",
                                                                children: "Date"
                                                            }),
                                                            /*#__PURE__*/ _jsx("th", {
                                                                className: "px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase",
                                                                children: "Status"
                                                            }),
                                                            /*#__PURE__*/ _jsx("th", {
                                                                className: "px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase",
                                                                children: "Actions"
                                                            })
                                                        ]
                                                    })
                                                }),
                                                /*#__PURE__*/ _jsx("tbody", {
                                                    className: "divide-y divide-gray-700",
                                                    children: projects.map((project)=>/*#__PURE__*/ _jsxs("tr", {
                                                            className: "hover:bg-gray-750 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ _jsxs("td", {
                                                                    className: "px-6 py-4",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx("div", {
                                                                            className: "text-sm font-medium text-white",
                                                                            children: project.title
                                                                        }),
                                                                        /*#__PURE__*/ _jsx("div", {
                                                                            className: "text-xs text-gray-400 mt-1",
                                                                            children: project.description
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ _jsx("td", {
                                                                    className: "px-6 py-4 text-sm text-gray-300",
                                                                    children: project.client
                                                                }),
                                                                /*#__PURE__*/ _jsx("td", {
                                                                    className: "px-6 py-4 text-sm text-gray-300",
                                                                    children: project.category
                                                                }),
                                                                /*#__PURE__*/ _jsx("td", {
                                                                    className: "px-6 py-4 text-sm text-gray-300",
                                                                    children: project.date
                                                                }),
                                                                /*#__PURE__*/ _jsx("td", {
                                                                    className: "px-6 py-4",
                                                                    children: /*#__PURE__*/ _jsx("span", {
                                                                        className: `px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(project.status)}`,
                                                                        children: project.status
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ _jsx("td", {
                                                                    className: "px-6 py-4 text-right",
                                                                    children: /*#__PURE__*/ _jsxs("div", {
                                                                        className: "flex gap-2 justify-end",
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx("button", {
                                                                                onClick: ()=>handleEdit(project, 'project'),
                                                                                className: "p-2 hover:bg-gray-700 rounded transition-colors",
                                                                                children: /*#__PURE__*/ _jsx(Edit, {
                                                                                    size: 16,
                                                                                    className: "text-blue-400"
                                                                                })
                                                                            }),
                                                                            /*#__PURE__*/ _jsx("button", {
                                                                                onClick: ()=>handleDelete(project.id, 'project'),
                                                                                className: "p-2 hover:bg-gray-700 rounded transition-colors",
                                                                                children: /*#__PURE__*/ _jsx(Trash2, {
                                                                                    size: 16,
                                                                                    className: "text-red-400"
                                                                                })
                                                                            })
                                                                        ]
                                                                    })
                                                                })
                                                            ]
                                                        }, project.id))
                                                })
                                            ]
                                        })
                                    })
                                ]
                            }),
                            activeTab === 'team' && /*#__PURE__*/ _jsxs(motion.div, {
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.4
                                },
                                children: [
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "flex items-center justify-between mb-6",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                children: [
                                                    /*#__PURE__*/ _jsx("h1", {
                                                        className: "text-2xl font-bold text-white mb-2",
                                                        children: "Team Members"
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        className: "text-gray-400",
                                                        children: "Manage your team"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("button", {
                                                onClick: ()=>handleAdd('team'),
                                                className: "px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Plus, {
                                                        size: 20
                                                    }),
                                                    "Add Team Member"
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
                                        children: teamMembers.map((member)=>/*#__PURE__*/ _jsxs(motion.div, {
                                                className: "bg-gray-800 border border-gray-700 rounded-xl p-6 hover:shadow-lg transition-all",
                                                initial: {
                                                    opacity: 0,
                                                    scale: 0.95
                                                },
                                                animate: {
                                                    opacity: 1,
                                                    scale: 1
                                                },
                                                children: [
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "flex items-start justify-between mb-4",
                                                        children: [
                                                            /*#__PURE__*/ _jsx("div", {
                                                                className: "w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white text-xl font-bold",
                                                                children: member.name.split(' ').map((n)=>n[0]).join('')
                                                            }),
                                                            /*#__PURE__*/ _jsxs("div", {
                                                                className: "flex gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ _jsx("button", {
                                                                        onClick: ()=>handleEdit(member, 'team'),
                                                                        className: "p-2 hover:bg-gray-700 rounded transition-colors",
                                                                        children: /*#__PURE__*/ _jsx(Edit, {
                                                                            size: 16,
                                                                            className: "text-blue-400"
                                                                        })
                                                                    }),
                                                                    /*#__PURE__*/ _jsx("button", {
                                                                        onClick: ()=>handleDelete(member.id, 'team'),
                                                                        className: "p-2 hover:bg-gray-700 rounded transition-colors",
                                                                        children: /*#__PURE__*/ _jsx(Trash2, {
                                                                            size: 16,
                                                                            className: "text-red-400"
                                                                        })
                                                                    })
                                                                ]
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsx("h3", {
                                                        className: "text-lg font-bold text-white mb-1",
                                                        children: member.name
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        className: "text-sm text-gray-400 mb-2",
                                                        children: member.role
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        className: "text-sm text-blue-400",
                                                        children: member.email
                                                    })
                                                ]
                                            }, member.id))
                                    })
                                ]
                            }),
                            activeTab === 'careers' && /*#__PURE__*/ _jsxs(motion.div, {
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.4
                                },
                                children: [
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "flex items-center justify-between mb-6",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                children: [
                                                    /*#__PURE__*/ _jsx("h1", {
                                                        className: "text-2xl font-bold text-white mb-2",
                                                        children: "Job Openings"
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        className: "text-gray-400",
                                                        children: "Manage career opportunities"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("button", {
                                                onClick: ()=>handleAdd('career'),
                                                className: "px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Plus, {
                                                        size: 20
                                                    }),
                                                    "Add Job Opening"
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "space-y-4",
                                        children: jobOpenings.map((job)=>/*#__PURE__*/ _jsx("div", {
                                                className: "bg-gray-800 border border-gray-700 rounded-xl p-6",
                                                children: /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-start justify-between",
                                                    children: [
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex-1",
                                                            children: [
                                                                /*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-center gap-3 mb-2",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx("h3", {
                                                                            className: "text-xl font-bold text-white",
                                                                            children: job.title
                                                                        }),
                                                                        /*#__PURE__*/ _jsx("span", {
                                                                            className: `px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(job.status)}`,
                                                                            children: job.status
                                                                        })
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex flex-wrap gap-4 text-sm text-gray-400",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsxs("span", {
                                                                            children: [
                                                                                "📍 ",
                                                                                job.location
                                                                            ]
                                                                        }),
                                                                        /*#__PURE__*/ _jsxs("span", {
                                                                            children: [
                                                                                "💼 ",
                                                                                job.department
                                                                            ]
                                                                        }),
                                                                        /*#__PURE__*/ _jsxs("span", {
                                                                            children: [
                                                                                "⏰ ",
                                                                                job.type
                                                                            ]
                                                                        }),
                                                                        /*#__PURE__*/ _jsxs("span", {
                                                                            children: [
                                                                                "💰 ",
                                                                                job.salary
                                                                            ]
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex gap-2",
                                                            children: [
                                                                /*#__PURE__*/ _jsx("button", {
                                                                    onClick: ()=>handleEdit(job, 'career'),
                                                                    className: "p-2 hover:bg-gray-700 rounded transition-colors",
                                                                    children: /*#__PURE__*/ _jsx(Edit, {
                                                                        size: 16,
                                                                        className: "text-blue-400"
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ _jsx("button", {
                                                                    onClick: ()=>handleDelete(job.id, 'career'),
                                                                    className: "p-2 hover:bg-gray-700 rounded transition-colors",
                                                                    children: /*#__PURE__*/ _jsx(Trash2, {
                                                                        size: 16,
                                                                        className: "text-red-400"
                                                                    })
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            }, job.id))
                                    })
                                ]
                            }),
                            activeTab === 'inquiries' && /*#__PURE__*/ _jsxs(motion.div, {
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.4
                                },
                                children: [
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mb-6",
                                        children: [
                                            /*#__PURE__*/ _jsx("h1", {
                                                className: "text-2xl font-bold text-white mb-2",
                                                children: "Inquiries"
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "text-gray-400",
                                                children: "Manage customer inquiries and messages"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "space-y-4",
                                        children: inquiries.map((inquiry)=>/*#__PURE__*/ _jsxs("div", {
                                                className: "bg-gray-800 border border-gray-700 rounded-xl p-6",
                                                children: [
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "flex items-start justify-between mb-4",
                                                        children: [
                                                            /*#__PURE__*/ _jsxs("div", {
                                                                className: "flex-1",
                                                                children: [
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        className: "flex items-center gap-3 mb-2",
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx("h3", {
                                                                                className: "text-lg font-bold text-white",
                                                                                children: inquiry.name
                                                                            }),
                                                                            /*#__PURE__*/ _jsx("span", {
                                                                                className: `px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(inquiry.status)}`,
                                                                                children: inquiry.status
                                                                            })
                                                                        ]
                                                                    }),
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        className: "space-y-1 text-sm text-gray-400",
                                                                        children: [
                                                                            /*#__PURE__*/ _jsxs("p", {
                                                                                children: [
                                                                                    "📧 ",
                                                                                    inquiry.email
                                                                                ]
                                                                            }),
                                                                            /*#__PURE__*/ _jsxs("p", {
                                                                                children: [
                                                                                    "🏢 ",
                                                                                    inquiry.company
                                                                                ]
                                                                            }),
                                                                            /*#__PURE__*/ _jsxs("p", {
                                                                                children: [
                                                                                    "📅 ",
                                                                                    inquiry.date
                                                                                ]
                                                                            })
                                                                        ]
                                                                    })
                                                                ]
                                                            }),
                                                            /*#__PURE__*/ _jsxs("div", {
                                                                className: "flex gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ _jsx("button", {
                                                                        onClick: ()=>{
                                                                            const updated = inquiries.map((i)=>i.id === inquiry.id ? {
                                                                                    ...i,
                                                                                    status: 'Read'
                                                                                } : i);
                                                                            setInquiries(updated);
                                                                        },
                                                                        className: "p-2 hover:bg-gray-700 rounded transition-colors",
                                                                        title: "Mark as Read",
                                                                        children: /*#__PURE__*/ _jsx(Eye, {
                                                                            size: 16,
                                                                            className: "text-blue-400"
                                                                        })
                                                                    }),
                                                                    /*#__PURE__*/ _jsx("button", {
                                                                        onClick: ()=>handleDelete(inquiry.id, 'inquiry'),
                                                                        className: "p-2 hover:bg-gray-700 rounded transition-colors",
                                                                        children: /*#__PURE__*/ _jsx(Trash2, {
                                                                            size: 16,
                                                                            className: "text-red-400"
                                                                        })
                                                                    })
                                                                ]
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "border-t border-gray-700 pt-4",
                                                        children: [
                                                            /*#__PURE__*/ _jsxs("p", {
                                                                className: "text-sm font-semibold text-white mb-2",
                                                                children: [
                                                                    "Subject: ",
                                                                    inquiry.subject
                                                                ]
                                                            }),
                                                            /*#__PURE__*/ _jsx("p", {
                                                                className: "text-sm text-gray-300",
                                                                children: inquiry.message
                                                            })
                                                        ]
                                                    })
                                                ]
                                            }, inquiry.id))
                                    })
                                ]
                            }),
                            activeTab === 'settings' && /*#__PURE__*/ _jsxs(motion.div, {
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.4
                                },
                                className: "bg-gray-800 rounded-xl p-8 shadow-sm border border-gray-700",
                                children: [
                                    /*#__PURE__*/ _jsx("h1", {
                                        className: "text-2xl font-bold text-white mb-2",
                                        children: "Settings"
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "text-gray-400 mb-6",
                                        children: "Configure your admin panel preferences"
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "space-y-6",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                children: [
                                                    /*#__PURE__*/ _jsx("label", {
                                                        className: "block text-sm font-semibold text-white mb-2",
                                                        children: "Company Name"
                                                    }),
                                                    /*#__PURE__*/ _jsx("input", {
                                                        type: "text",
                                                        defaultValue: "CleverByte Technologies",
                                                        className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                children: [
                                                    /*#__PURE__*/ _jsx("label", {
                                                        className: "block text-sm font-semibold text-white mb-2",
                                                        children: "Contact Email"
                                                    }),
                                                    /*#__PURE__*/ _jsx("input", {
                                                        type: "email",
                                                        defaultValue: "info@cleverbyte.com",
                                                        className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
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
                                                        defaultValue: "+1 (555) 123-4567",
                                                        className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("button", {
                                                className: "px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Save, {
                                                        size: 20
                                                    }),
                                                    "Save Settings"
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                ]
            }),
            showModal && editingItem && /*#__PURE__*/ _jsx("div", {
                className: "fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4",
                children: /*#__PURE__*/ _jsxs(motion.div, {
                    initial: {
                        opacity: 0,
                        scale: 0.95
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    className: "bg-gray-800 border border-gray-700 rounded-xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto",
                    children: [
                        /*#__PURE__*/ _jsxs("div", {
                            className: "flex items-center justify-between mb-6",
                            children: [
                                /*#__PURE__*/ _jsxs("h2", {
                                    className: "text-2xl font-bold text-white",
                                    children: [
                                        editingItem.id > 1000000 ? 'Add New' : 'Edit',
                                        " ",
                                        editingItem.type === 'blog' ? 'Blog Post' : editingItem.type === 'project' ? 'Project' : editingItem.type === 'team' ? 'Team Member' : 'Job Opening'
                                    ]
                                }),
                                /*#__PURE__*/ _jsx("button", {
                                    onClick: ()=>{
                                        setShowModal(false);
                                        setEditingItem(null);
                                    },
                                    className: "p-2 hover:bg-gray-700 rounded transition-colors",
                                    children: /*#__PURE__*/ _jsx(X, {
                                        size: 20,
                                        className: "text-gray-400"
                                    })
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsxs("div", {
                            className: "space-y-4",
                            children: [
                                editingItem.type === 'blog' && /*#__PURE__*/ _jsxs(_Fragment, {
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Title"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "text",
                                                    value: editingItem.title || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            title: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Excerpt"
                                                }),
                                                /*#__PURE__*/ _jsx("textarea", {
                                                    value: editingItem.excerpt || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            excerpt: e.target.value
                                                        }),
                                                    rows: 3,
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Author"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "text",
                                                    value: editingItem.author || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            author: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Category"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "text",
                                                    value: editingItem.category || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            category: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Status"
                                                }),
                                                /*#__PURE__*/ _jsxs("select", {
                                                    value: editingItem.status || 'Draft',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            status: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none",
                                                    children: [
                                                        /*#__PURE__*/ _jsx("option", {
                                                            value: "Draft",
                                                            children: "Draft"
                                                        }),
                                                        /*#__PURE__*/ _jsx("option", {
                                                            value: "Published",
                                                            children: "Published"
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                editingItem.type === 'project' && /*#__PURE__*/ _jsxs(_Fragment, {
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Project Name"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "text",
                                                    value: editingItem.title || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            title: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Client"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "text",
                                                    value: editingItem.client || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            client: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Category"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "text",
                                                    value: editingItem.category || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            category: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Description"
                                                }),
                                                /*#__PURE__*/ _jsx("textarea", {
                                                    value: editingItem.description || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            description: e.target.value
                                                        }),
                                                    rows: 3,
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Status"
                                                }),
                                                /*#__PURE__*/ _jsxs("select", {
                                                    value: editingItem.status || 'In Progress',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            status: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none",
                                                    children: [
                                                        /*#__PURE__*/ _jsx("option", {
                                                            value: "In Progress",
                                                            children: "In Progress"
                                                        }),
                                                        /*#__PURE__*/ _jsx("option", {
                                                            value: "Completed",
                                                            children: "Completed"
                                                        }),
                                                        /*#__PURE__*/ _jsx("option", {
                                                            value: "Review",
                                                            children: "Review"
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                editingItem.type === 'team' && /*#__PURE__*/ _jsxs(_Fragment, {
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Name"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "text",
                                                    value: editingItem.name || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            name: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Role"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "text",
                                                    value: editingItem.role || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            role: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Email"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "email",
                                                    value: editingItem.email || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            email: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                editingItem.type === 'career' && /*#__PURE__*/ _jsxs(_Fragment, {
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Job Title"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "text",
                                                    value: editingItem.title || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            title: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Department"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "text",
                                                    value: editingItem.department || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            department: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Location"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "text",
                                                    value: editingItem.location || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            location: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Type"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "text",
                                                    value: editingItem.type || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            type: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Salary Range"
                                                }),
                                                /*#__PURE__*/ _jsx("input", {
                                                    type: "text",
                                                    value: editingItem.salary || '',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            salary: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none"
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            children: [
                                                /*#__PURE__*/ _jsx("label", {
                                                    className: "block text-sm font-semibold text-white mb-2",
                                                    children: "Status"
                                                }),
                                                /*#__PURE__*/ _jsxs("select", {
                                                    value: editingItem.status || 'Open',
                                                    onChange: (e)=>setEditingItem({
                                                            ...editingItem,
                                                            status: e.target.value
                                                        }),
                                                    className: "w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-600 outline-none",
                                                    children: [
                                                        /*#__PURE__*/ _jsx("option", {
                                                            value: "Open",
                                                            children: "Open"
                                                        }),
                                                        /*#__PURE__*/ _jsx("option", {
                                                            value: "Closed",
                                                            children: "Closed"
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsxs("div", {
                            className: "flex gap-3 mt-6",
                            children: [
                                /*#__PURE__*/ _jsxs("button", {
                                    onClick: handleSave,
                                    className: "flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2",
                                    children: [
                                        /*#__PURE__*/ _jsx(Save, {
                                            size: 20
                                        }),
                                        "Save Changes"
                                    ]
                                }),
                                /*#__PURE__*/ _jsx("button", {
                                    onClick: ()=>{
                                        setShowModal(false);
                                        setEditingItem(null);
                                    },
                                    className: "px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors",
                                    children: "Cancel"
                                })
                            ]
                        })
                    ]
                })
            })
        ]
    });
}
