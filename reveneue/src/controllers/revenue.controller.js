const service = require('../services/revenue.service');

exports.getRevenue = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const result = await service.getRevenue(page, limit);
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

exports.createInitialRevenue = async (req, res) => {
    try {
        const data = req.body;
        const result = await service.createInitialRevenue(data);
        return res.status(201).json(result);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};


exports.updateRevenueWhenTicketBought = async (req, res) => {
    try {
        const { organizerUserName, revenue } = req.body;
        const result = await service.updateRevenueWhenTicketBought(organizerUserName, revenue);
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
exports.searchRevenue = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const OrganizerUserName = req.query.OrganizerUserName;
        const result = await service.searchRevenue(OrganizerUserName, page, limit);
        return res.status(200).json(result);
    } catch (error) {
        console.error('Error in finding revenues:', error);
        return res.status(500).json({ error: error.message });

    }
}
