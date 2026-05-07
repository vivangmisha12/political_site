import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Calendar, Clock, CheckCircle, RefreshCcw, Trash2 } from 'lucide-react';
import axios from 'axios';

const ManageRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/join/all');
            setRequests(response.data);
        } catch (error) {
            console.error('Error fetching requests:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/join/${id}/status`, { status });
            fetchRequests();
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    const getStatusBadge = (status) => {
        switch(status) {
            case 'pending': return <span className="l-badge warn">Pending</span>;
            case 'contacted': return <span className="l-badge info">Contacted</span>;
            case 'joined': return <span className="l-badge success">Joined</span>;
            default: return <span className="l-badge">{status}</span>;
        }
    };

    return (
        <div className="manage-requests">
            <div className="welcome-section">
                <h1>Join Requests</h1>
                <button className="btn-outline-light" onClick={fetchRequests}>
                    <RefreshCcw size={18} /> Refresh List
                </button>
            </div>

            {loading ? (
                <div className="loading-state">Loading requests...</div>
            ) : (
                <div className="requests-list">
                    {requests.length === 0 ? (
                        <p>No join requests yet.</p>
                    ) : (
                        requests.map(req => (
                            <div key={req._id} className="request-card-light">
                                <div className="request-header">
                                    <div className="req-user-info">
                                        <h3>{req.name}</h3>
                                        {getStatusBadge(req.status)}
                                    </div>
                                    <div className="req-date">
                                        <Clock size={14} /> {new Date(req.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className="request-body">
                                    <div className="req-details-grid">
                                        <div className="req-item">
                                            <Phone size={14} /> {req.phone}
                                        </div>
                                        <div className="req-item">
                                            <Mail size={14} /> {req.email || 'N/A'}
                                        </div>
                                        <div className="req-item">
                                            <MapPin size={14} /> {req.address}
                                        </div>
                                    </div>
                                    {req.message && (
                                        <div className="req-message">
                                            <strong>Message:</strong>
                                            <p>{req.message}</p>
                                        </div>
                                    )}
                                </div>
                                <div className="request-footer">
                                    <div className="action-buttons">
                                        <button 
                                            className="action-btn contacted"
                                            onClick={() => handleStatusUpdate(req._id, 'contacted')}
                                        >
                                            Mark as Contacted
                                        </button>
                                        <button 
                                            className="action-btn joined"
                                            onClick={() => handleStatusUpdate(req._id, 'joined')}
                                        >
                                            <CheckCircle size={14} /> Mark as Joined
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default ManageRequests;
