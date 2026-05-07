import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import '../styles/Join.css';
import { User, Phone, Mail, MapPin, Send, CheckCircle, Heart, Users } from 'lucide-react';
import axios from 'axios';

const Join = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [joinType, setJoinType] = useState('volunteer');
    const [verifiedPhone, setVerifiedPhone] = useState('');
    
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        address: '',
        message: '',
        amount: '',
        stateName: '',
        villageCity: '',
        districtName: '',
        constituencyName: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const type = searchParams.get('type') || 'volunteer';
        const phone = localStorage.getItem('verifiedPhone') || '';
        
        setJoinType(type);
        setVerifiedPhone(phone);
        setFormData(prev => ({
            ...prev,
            phone: phone
        }));

        // Clear from localStorage after retrieval
        localStorage.removeItem('verifiedPhone');
        localStorage.removeItem('joinAction');
    }, [searchParams]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const endpoint = joinType === 'donate' 
                ? 'http://localhost:5000/api/donate/submit'
                : 'http://localhost:5000/api/join/submit';
            
            await axios.post(endpoint, { ...formData, joinType });
            setSubmitted(true);
        } catch (error) {
            alert('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const getTitleByType = () => {
        switch(joinType) {
            case 'volunteer':
                return 'Become a Volunteer';
            case 'member':
                return 'Become a Member';
            case 'donate':
                return 'Make a Donation';
            default:
                return 'Join the Movement';
        }
    };

    const getDescriptionByType = () => {
        switch(joinType) {
            case 'volunteer':
                return 'Join our volunteers and help build a stronger India through grassroots initiatives.';
            case 'member':
                return 'Become an official member and be part of our decision-making process.';
            case 'donate':
                return 'Support our mission by making a donation. Every contribution helps.';
            default:
                return 'Join the Revolution';
        }
    };

    if (submitted) {
        return (
            <div className="join-success-page">
                <div className="success-card">
                    <CheckCircle size={80} color="#10b981" />
                    <h1>Jai Hind!</h1>
                    <p>
                        {joinType === 'donate' 
                            ? 'Thank you for your generous donation. We appreciate your support!' 
                            : 'Thank you for joining the movement. Our team will contact you shortly.'}
                    </p>
                    <button className="btn-primary-red" onClick={() => { setSubmitted(false); navigate('/'); }}>Back to Home</button>
                </div>
            </div>
        );
    }

    return (
        <div className="join-page">
            <div className="join-hero">
                <div className="container">
                    <h1>{getTitleByType()}</h1>
                    <p>{getDescriptionByType()}</p>
                </div>
            </div>

            <div className="container py-5">
                <div className="join-grid">
                    <div className="join-info">
                        <h2>
                            {joinType === 'volunteer' && <>
                                <Users size={24} /> Volunteer with Us
                            </>}
                            {joinType === 'member' && <>
                                <Users size={24} /> Become a Member
                            </>}
                            {joinType === 'donate' && <>
                                <Heart size={24} /> Support Our Mission
                            </>}
                        </h2>
                        <div className="info-item">
                            <div className="info-icon"><CheckCircle size={20} /></div>
                            <div>
                                <strong>
                                    {joinType === 'volunteer' && 'Grassroots Impact'}
                                    {joinType === 'member' && 'Official Membership'}
                                    {joinType === 'donate' && 'Direct Contribution'}
                                </strong>
                                <p>
                                    {joinType === 'volunteer' && 'Work at the local level to create real change in your community.'}
                                    {joinType === 'member' && 'Get voting rights and participate in party decisions.'}
                                    {joinType === 'donate' && 'Help us fund our initiatives and campaigns.'}
                                </p>
                            </div>
                        </div>
                        <div className="info-item">
                            <div className="info-icon"><CheckCircle size={20} /></div>
                            <div>
                                <strong>Flexible Commitment</strong>
                                <p>Choose your level of involvement based on your availability and capacity.</p>
                            </div>
                        </div>
                        <div className="info-item">
                            <div className="info-icon"><CheckCircle size={20} /></div>
                            <div>
                                <strong>Be Part of History</strong>
                                <p>Join millions building a better India for future generations.</p>
                            </div>
                        </div>
                    </div>

                    <div className="join-form-card">
                        <h2>
                            {joinType === 'volunteer' && 'Volunteer Form'}
                            {joinType === 'member' && 'Membership Form'}
                            {joinType === 'donate' && 'Donation Form'}
                        </h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group-light">
                                <label><User size={16} /> Full Name</label>
                                <input 
                                    type="text" 
                                    name="name" 
                                    placeholder="Enter your name" 
                                    onChange={handleChange} 
                                    required 
                                />
                            </div>
                            <div className="form-group-light">
                                <label><Phone size={16} /> Phone Number</label>
                                <input 
                                    type="tel" 
                                    name="phone" 
                                    placeholder="Enter your mobile number" 
                                    value={formData.phone}
                                    onChange={handleChange} 
                                    required 
                                    readOnly
                                />
                            </div>
                            <div className="form-group-light">
                                <label><Mail size={16} /> Email Address (Optional)</label>
                                <input 
                                    type="email" 
                                    name="email" 
                                    placeholder="Enter your email" 
                                    onChange={handleChange} 
                                />
                            </div>

                            {joinType === 'volunteer' && (
                                <>
                                    <div className="form-row">
                                        <div className="form-group-light">
                                            <label>State Name</label>
                                            <select 
                                                name="stateName" 
                                                onChange={handleChange}
                                                value={formData.stateName}
                                            >
                                                <option value="">-select-</option>
                                                <option value="andhra_pradesh">Andhra Pradesh</option>
                                                <option value="arunachal_pradesh">Arunachal Pradesh</option>
                                                <option value="assam">Assam</option>
                                                <option value="bihar">Bihar</option>
                                                <option value="chhattisgarh">Chhattisgarh</option>
                                                <option value="goa">Goa</option>
                                                <option value="gujarat">Gujarat</option>
                                                <option value="haryana">Haryana</option>
                                                <option value="himachal_pradesh">Himachal Pradesh</option>
                                                <option value="jharkhand">Jharkhand</option>
                                                <option value="karnataka">Karnataka</option>
                                                <option value="kerala">Kerala</option>
                                                <option value="madhya_pradesh">Madhya Pradesh</option>
                                                <option value="maharashtra">Maharashtra</option>
                                                <option value="manipur">Manipur</option>
                                                <option value="meghalaya">Meghalaya</option>
                                                <option value="mizoram">Mizoram</option>
                                                <option value="nagaland">Nagaland</option>
                                                <option value="odisha">Odisha</option>
                                                <option value="punjab">Punjab</option>
                                                <option value="rajasthan">Rajasthan</option>
                                                <option value="sikkim">Sikkim</option>
                                                <option value="tamil_nadu">Tamil Nadu</option>
                                                <option value="telangana">Telangana</option>
                                                <option value="tripura">Tripura</option>
                                                <option value="uttar_pradesh">Uttar Pradesh</option>
                                                <option value="uttarakhand">Uttarakhand</option>
                                                <option value="west_bengal">West Bengal</option>
                                                <option value="andaman_nicobar">Andaman and Nicobar Islands</option>
                                                <option value="chandigarh">Chandigarh</option>
                                                <option value="dadra_nagar">Dadra and Nagar Haveli</option>
                                                <option value="daman_diu">Daman and Diu</option>
                                                <option value="delhi">Delhi</option>
                                                <option value="lakshadweep">Lakshadweep</option>
                                                <option value="puducherry">Puducherry</option>
                                            </select>
                                        </div>
                                        <div className="form-group-light">
                                            <label>Village / City Name</label>
                                            <input 
                                                type="text" 
                                                name="villageCity" 
                                                placeholder="Village Name" 
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group-light">
                                            <label>District Name</label>
                                            <select 
                                                name="districtName" 
                                                onChange={handleChange}
                                            >
                                                <option value="">-select-</option>
                                                <option value="north_delhi">North Delhi</option>
                                                <option value="south_delhi">South Delhi</option>
                                                <option value="east_delhi">East Delhi</option>
                                                <option value="west_delhi">West Delhi</option>
                                                <option value="central_delhi">Central Delhi</option>
                                            </select>
                                        </div>
                                        <div className="form-group-light">
                                            <label>Constituency Name</label>
                                            <select 
                                                name="constituencyName" 
                                                onChange={handleChange}
                                            >
                                                <option value="">-select-</option>
                                                <option value="new_delhi">New Delhi</option>
                                                <option value="east_delhi">East Delhi</option>
                                                <option value="north_delhi">North Delhi</option>
                                                <option value="south_delhi">South Delhi</option>
                                                <option value="west_delhi">West Delhi</option>
                                            </select>
                                        </div>
                                    </div>
                                </>
                            )}

                            <div className="form-group-light">
                                <label><MapPin size={16} /> Residential Address</label>
                                <input 
                                    type="text" 
                                    name="address" 
                                    placeholder="Enter your city/district" 
                                    onChange={handleChange} 
                                    required 
                                />
                            </div>
                            
                            {joinType === 'donate' && (
                                <div className="form-group-light">
                                    <label><Heart size={16} /> Donation Amount (₹)</label>
                                    <input 
                                        type="number" 
                                        name="amount" 
                                        placeholder="Enter amount in rupees" 
                                        onChange={handleChange} 
                                        required 
                                        min="100"
                                    />
                                </div>
                            )}

                            <div className="form-group-light">
                                <label>Tell us more (Optional)</label>
                                <textarea 
                                    name="message" 
                                    rows="3" 
                                    placeholder={
                                        joinType === 'volunteer' 
                                            ? 'What skills can you contribute?' 
                                            : joinType === 'donate'
                                            ? 'Any message for us?'
                                            : 'Tell us a bit about yourself'
                                    }
                                    onChange={handleChange}
                                ></textarea>
                            </div>
                            <button type="submit" className="btn-full-red" disabled={loading}>
                                {loading ? 'Submitting...' : (
                                    <>
                                        {joinType === 'volunteer' && 'Join as Volunteer'}
                                        {joinType === 'member' && 'Become a Member'}
                                        {joinType === 'donate' && 'Make Donation'}
                                    </>
                                )} <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Join;
