import React, { useState } from 'react';
import { X, Phone } from 'lucide-react';
import '../styles/PhoneVerificationModal.css';

const PhoneVerificationModal = ({ isOpen, onClose, onVerify, actionType }) => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [showOtpInput, setShowOtpInput] = useState(false);
    const [loading, setLoading] = useState(false);
    const [agreed, setAgreed] = useState(false);

    const handleSendOtp = async () => {
        if (!phoneNumber || !agreed) {
            alert('Please enter phone number and agree to the terms');
            return;
        }
        setLoading(true);
        try {
            // Mock OTP sending for testing
            console.log('📱 Testing with phone:', phoneNumber);
            console.log('📝 OTP: 123456 (for testing)');
            alert(`✅ OTP sent to +91${phoneNumber}\n\n🧪 Test OTP: 123456`);
            setShowOtpInput(true);
        } catch (error) {
            alert('Failed to send OTP');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = () => {
        if (!otp) {
            alert('Please enter OTP');
            return;
        }
        // Mock verification - in real app, verify with backend
        if (otp === '123456' || otp.length === 6) {
            onVerify(phoneNumber, actionType);
            handleReset();
        } else {
            alert('Invalid OTP');
        }
    };

    const handleReset = () => {
        setPhoneNumber('');
        setOtp('');
        setShowOtpInput(false);
        setAgreed(false);
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="modal-close" onClick={() => { handleReset(); onClose(); }}>
                    <X size={24} />
                </button>

                <div className="modal-header">
                    <div className="bjp-logo">
                        <img src="/src/assets/torch.png" alt="BJP" />
                    </div>
                    <h2>Join the Movement</h2>
                </div>

                <div className="modal-body">
                    <div className="phone-section">
                        <h3>Give a missed call on</h3>
                        <div className="missed-call-number">
                            <Phone size={20} />
                            <span>88 00 00 2024</span>
                        </div>
                    </div>

                    <div className="divider-or">
                        <span>or</span>
                    </div>

                    <div className="phone-input-section">
                        <label>Enter Your Mobile Number <span className="required">*</span></label>
                        <div className="input-wrapper">
                            <select className="country-code" disabled>
                                <option>🇮🇳 +91</option>
                            </select>
                            <input
                                type="tel"
                                placeholder="Enter your mobile number"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                disabled={showOtpInput}
                            />
                        </div>
                    </div>

                    {!showOtpInput && (
                        <>
                            <div className="checkbox-section">
                                <input
                                    type="checkbox"
                                    id="agree"
                                    checked={agreed}
                                    onChange={(e) => setAgreed(e.target.checked)}
                                />
                                <label htmlFor="agree">
                                    I certify that above provided information is correct and there is no mistake. I know that all further communication will be done on above provided details
                                </label>
                            </div>

                            <button
                                className="btn-send-otp"
                                onClick={handleSendOtp}
                                disabled={loading}
                            >
                                {loading ? 'Sending...' : 'Send OTP'}
                            </button>
                        </>
                    )}

                    {showOtpInput && (
                        <>
                            <div className="otp-input-section">
                                <label>Enter OTP <span className="required">*</span></label>
                                <input
                                    type="text"
                                    placeholder="Enter 6-digit OTP"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                    maxLength="6"
                                />
                                <p className="otp-hint">OTP sent to +91{phoneNumber}</p>
                            </div>

                            <button
                                className="btn-verify-otp"
                                onClick={handleVerifyOtp}
                            >
                                Verify OTP
                            </button>

                            <button
                                className="btn-resend"
                                onClick={handleSendOtp}
                            >
                                Resend OTP
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PhoneVerificationModal;
