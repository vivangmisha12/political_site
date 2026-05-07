import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/AdminDashboard.css';
import { 
    LayoutDashboard, 
    FileText, 
    Image as ImageIcon, 
    Users, 
    Settings, 
    LogOut, 
    Plus,
    Search,
    Bell,
    ChevronRight,
    TrendingUp,
    UserPlus
} from 'lucide-react';
import ManageGallery from './ManageGallery';
import ManageRequests from './ManageRequests';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    const stats = [
        { title: 'Total News', count: '45', growth: '+5', icon: <FileText size={20} />, color: '#b71c1c' },
        { title: 'Photos', count: '128', growth: '+12', icon: <ImageIcon size={20} />, color: '#b71c1c' },
        { title: 'Supporters', count: '1,240', growth: '+85', icon: <Users size={20} />, color: '#b71c1c' },
        { title: 'Events', count: '24', growth: '+2', icon: <TrendingUp size={20} />, color: '#b71c1c' },
    ];

    return (
        <div className="admin-light-layout">
            {/* Top Header - Spans full width */}
            <header className="top-header-light">
                <div className="header-brand">
                    <div className="logo-oval-wrap">
                        <img src="/src/assets/torch.png" alt="Logo" style={{ height: '25px' }} />
                    </div>
                    <h2>Admin Portal</h2>
                </div>
                <div className="header-search">
                    <Search size={18} />
                    <input type="text" placeholder="Search data..." />
                </div>
                <div className="header-user">
                    <div className="notif-btn">
                        <Bell size={20} />
                        <span className="notif-dot"></span>
                    </div>
                    <div className="user-profile-light">
                        <img src="/src/assets/partleader.png" alt="Admin" />
                        <div className="user-meta">
                            <strong>Super Admin</strong>
                            <span>Administrator</span>
                        </div>
                    </div>
                </div>
            </header>

            <div className="admin-body">
                {/* Sidebar - Now below the header */}
                <aside className="sidebar-light">
                    <nav className="nav-list">
                        <div className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
                            <LayoutDashboard size={18} /> Dashboard
                        </div>
                        <div className={`nav-link ${activeTab === 'news' ? 'active' : ''}`} onClick={() => setActiveTab('news')}>
                            <FileText size={18} /> News & Media
                        </div>
                        <div className={`nav-link ${activeTab === 'gallery' ? 'active' : ''}`} onClick={() => setActiveTab('gallery')}>
                            <ImageIcon size={18} /> Photo Gallery
                        </div>
                        <div className={`nav-link ${activeTab === 'requests' ? 'active' : ''}`} onClick={() => setActiveTab('requests')}>
                            <UserPlus size={18} /> Join Requests
                        </div>
                        <div className={`nav-link ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
                            <Users size={18} /> User Management
                        </div>
                        <div className="nav-divider"></div>
                        <div className="nav-link"><Settings size={18} /> Settings</div>
                    </nav>

                    <div className="sidebar-footer">
                        <button className="btn-logout-light" onClick={handleLogout}>
                            <LogOut size={18} /> Logout
                        </button>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="main-content-light">
                    <div className="page-content">
                        {activeTab === 'dashboard' && (
                            <>
                                <div className="welcome-section">
                                    <h1>Dashboard Overview</h1>
                                    <button className="btn-primary-red">
                                        <Plus size={18} /> Create New
                                    </button>
                                </div>

                                <div className="stats-row">
                                    {stats.map((stat, i) => (
                                        <div key={i} className="stat-box-light">
                                            <div className="stat-icon-wrap" style={{ color: stat.color }}>
                                                {stat.icon}
                                            </div>
                                            <div className="stat-details">
                                                <p>{stat.title}</p>
                                                <h3>{stat.count}</h3>
                                                <span className="stat-growth">{stat.growth} this month</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="data-card">
                                    <div className="card-header">
                                        <h2>Recent Activities</h2>
                                        <button className="text-btn">View All <ChevronRight size={16} /></button>
                                    </div>
                                    <div className="light-table">
                                        <div className="t-row t-head">
                                            <span>Description</span>
                                            <span>Category</span>
                                            <span>Date</span>
                                            <span>Status</span>
                                        </div>
                                        <div className="t-row">
                                            <span>New Rally in Bihar</span>
                                            <span>Events</span>
                                            <span>Oct 25, 2026</span>
                                            <span className="l-badge success">Published</span>
                                        </div>
                                        <div className="t-row">
                                            <span>Economic Policy Review</span>
                                            <span>Press Release</span>
                                            <span>Oct 24, 2026</span>
                                            <span className="l-badge warn">Draft</span>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === 'gallery' && <ManageGallery />}
                        {activeTab === 'requests' && <ManageRequests />}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
