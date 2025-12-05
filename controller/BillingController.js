const Billing = require('../model/Billing');

// @desc Create Billing
// @route POST /api/billing
exports.createBilling = async (req, res) => {
    try {
        const { patient, type, items, totalAmount, paidAmount } = req.body;

        // Calculate payment status
        let paymentStatus = 'unpaid';
        if (paidAmount >= totalAmount) {
            paymentStatus = 'paid';
        } else if (paidAmount > 0) {
            paymentStatus = 'partially_paid';
        }

        const billing = await Billing.create({
            patient,
            type,
            items,
            totalAmount,
            paidAmount: paidAmount || 0,
            paymentStatus
        });

        res.status(201).json({
            message: "Billing record created successfully",
            billing
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};