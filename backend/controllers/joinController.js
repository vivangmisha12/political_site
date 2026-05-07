const JoinRequest = require('../models/JoinRequest');
const axios = require('axios');

exports.submitRequest = async (req, res) => {
    try {
        const { name, phone, email, address, message } = req.body;

        const newRequest = new JoinRequest({
            name,
            phone,
            email,
            address,
            message
        });

        await newRequest.save();

        // Optional: SMS Notification to Admin
        // You can use Fast2SMS or Twilio here
        /*
        try {
            const adminPhone = 'YOUR_ADMIN_PHONE';
            const apiKey = process.env.FAST2SMS_KEY;
            await axios.get(`https://www.fast2sms.com/dev/bulkV2?authorization=${apiKey}&route=v3&sender_id=TXTIND&message=New Join Request from ${name} (${phone})&numbers=${adminPhone}`);
            console.log('SMS Sent to Admin');
        } catch (smsError) {
            console.error('SMS Failed:', smsError.message);
        }
        */

        res.status(201).json({ message: 'Request submitted successfully!', data: newRequest });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.getRequests = async (req, res) => {
    try {
        const requests = await JoinRequest.find().sort({ createdAt: -1 });
        res.status(200).json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.updateStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const request = await JoinRequest.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.status(200).json(request);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
