const Revenue = require("../models/revenue.model");
const { Op } = require("sequelize")

exports.getRevenue = async (page = 1, limit = 10) => {
    try {
        const offset = (page - 1) * limit;
        const revenues = await Revenue.findAndCountAll({
            offset,
            limit,

        });

        return {
            totalItems: revenues.count,
            totalPages: Math.ceil(revenues.count / limit),
            currentPage: parseInt(page),
            data: revenues.rows,
        };
    } catch (error) {
        console.error('Error in finding revenues:', error);
        throw error;
    }
};

exports.createInitialRevenue = async (revenueData) => {
    try {
        return await Revenue.create({
            OrganizerUserName: revenueData.username,
            // eventName: revenueData.eventName,
            organizerEmail: revenueData.email,
            revenue: 0,
            // ticketPrice: revenueData.ticketPrice,
            soldTicketCount: 0,
            gettingPercentage: 10,
            date: new Date(),
        });
    } catch (error) {
        console.error('Error in creating initial revenue:', error);
        throw error;
    }
};

exports.updateRevenueWhenTicketBought = async (organizerUserName, revenue) => {
    try {
        const revenueRecord = await Revenue.findOne({
            where: {
                OrganizerUserName: organizerUserName,
                // eventName: eventName,
            },
        });

        if (!revenueRecord) {
            throw new Error('Revenue record not found for the organizer and event.');
        }

        revenueRecord.soldTicketCount += 1;
        revenueRecord.revenue += revenue;
        await revenueRecord.save();
        return revenueRecord;
    } catch (error) {
        console.error('Error in updating revenue:', error);
        throw error;
    }
};

exports.searchRevenue = async (OrganizerUserName, page, limit) => {
    try {
        const offset = (page - 1) * limit;
        const revenues = await Revenue.findAndCountAll({
            where: {
                OrganizerUserName: {
                    [Op.like]: `%${OrganizerUserName}%`
                },
           },
            offset,
            limit,
        });
        return revenues;
    } catch (error) {
        console.error('Error in finding revenues:', error);
        throw error;
    }
}