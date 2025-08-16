const Ticket = require('../models/ticket.model');
const { Op } = require('sequelize');

exports.saveTicketData = async (ticketData) => {
    try {
        return await Ticket.create(ticketData);
    } catch (error) {
        throw new Error(error.message || "ticket not created");
    }
}

exports.searchAllUpcomingEvents = async (username, title, page, limit) => {
    try {
        const offset = (page - 1) * limit;
        const whereClause = {
            username: username,
            eventTitle: { [Op.like]: `%${title}%` },
        };
        const { rows: events, count: total } = await Ticket.findAndCountAll({
            where: whereClause,
            limit: parseInt(limit),
            offset: parseInt(offset),
        });
        return {
            events,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    } catch (error) {
        console.error('Error searching upcoming events:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

exports.verifyTicket = async (ticketData) => {
    try {
        const ticket = await Ticket.findOne({ where: { id: ticketData.id } });
        if (!ticket) {
            return "ticket not found";
        }
        await ticket.update({ status: 'verified' });
        return ticket;
    } catch (error) {
        throw new Error("ticket not verified", error);
    }
}

exports.updateStatus = async (id) => {
    try {
        const ticket = await Ticket.findOne({ where: { id: id } });
        if (!ticket) {
            return "ticket not found";
        }
        await ticket.update({ status: 'paid' });
        return ticket;
    } catch (error) {
        throw new Error("ticket not updated", error);
    }
}

exports.getAttendenceCount = async (id) => {
    try {
        return await Ticket.count({
            where: {
                eventId: id,
                status: 'verified'
            }
        });
    } catch (error) {
        throw new Error("no tickets not found", error);
    }
}

exports.getAbsentCount = async (id) => {
    try {
        return await Ticket.count({
            where: {
                eventId: id,
                status: 'paid'
            }
        });
    } catch (error) {
        throw new Error("no tickets not found", error);
    }
}

exports.findByAttendeeUserName = async (username, limit, page) => {
    try {
        const offset = (page - 1) * limit;

        const { count, rows: events } = await Ticket.findAndCountAll({
            where: { username },
            limit,
            offset
        });

        if (events.length === 0) {
            throw new Error("No events found for the specified attendee.");
        }

        return {
            success: true,
            events,
            pagination: {
                total: count,
                page,
                totalPages: Math.ceil(count / limit)
            }
        };

    } catch (error) {
        throw new Error(`Error finding attendee events: ${error.message}`);
    }
};

exports.findByLatestEventUpcomingAttendeeUserName = async (username) => {
    try {
        const latestEvent = await Ticket.findOne({
            where: { username },
            order: [['eventStartDate', 'DESC']],
        });

        if (!latestEvent) {
            throw new Error("No events found for the specified attendee.");
        }

        return {
            success: true,
            event: latestEvent
        };

    } catch (error) {
        throw new Error(`Error finding latest attendee event: ${error.message}`);
    }
};

