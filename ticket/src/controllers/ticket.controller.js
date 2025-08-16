const ticketService = require('../services/ticket.service');
const QRCode = require("qrcode");
const crypto = require("crypto");
const merchant_id = "1229850";
const merchant_secret = "MTU5MzYzNzQyNTM3NDU0MDM0MDk5NTgzNDExODE0MzA5OTQ3ODM=";

exports.genreteTicket = async (req, res) => {
    try {
        const ticket = await ticketService.saveTicketData(req.body);
        const qrData = JSON.stringify(ticket);
        const qrCode = await QRCode.toDataURL(qrData);
        res.status(201).json({
            ticketId: ticket.id,
            qrCode: qrCode,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.verifyTicket = async (req, res, next) => {
    try {
        const ticket = await ticketService.verifyTicket(req.body);
        if (ticket == "ticket not found") {
            const error = new Error();
            error.status = 404;
            error.message = "ticket not found";
            throw error;

        }
        res.status(200).json({ message: "ticket verified" });
    } catch (error) {
        next(error);
    }
}
exports.updateStatus = async (req, res) => {
    try {
        const ticket = await ticketService.updateStatus(req.params.id);
        if (ticket == "ticket not found") {
            res.status(404).json({ message: "ticket not found" });
        }
        res.status(200).json({ message: "ticket verified" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

}
exports.findByAttendeeEventsByUserName = async (req, res) => {
    try {
        const username = req.params.username;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        const result = await ticketService.findByAttendeeUserName(username, limit, page);

        return res.status(200).json(result);

    } catch (error) {
        res.status(500).json({
            error: "Failed to find attendee",
            details: error.message
        });
    }
};

exports.findByAttendeeEventByUserName = async (req, res) => {
    try {
        const username = req.params.username;

        const result = await ticketService.findByLatestEventUpcomingAttendeeUserName(username);

        return res.status(200).json(result);

    } catch (error) {
        res.status(500).json({
            error: "Failed to find attendee",
            details: error.message
        });
    }
};

exports.startPayment = async (req, res) => {
    const { order_id, amount, currency } = req.body;
    const hash = crypto
        .createHash("md5")
        .update(
            merchant_id +
            order_id +
            amount +
            currency +
            crypto
                .createHash("md5")
                .update(merchant_secret)
                .digest("hex")
                .toUpperCase()
        )
        .digest("hex")
        .toUpperCase();
    res.json({ hash, merchant_id });
}

exports.notifyPaymemt = async (req, res) => {
    const {
        merchant_id,
        order_id,
        payhere_amount,
        payhere_currency,
        status_code,
        md5sig,
    } = req.body;


    const local_md5sig = crypto
        .createHash("md5")
        .update(
            merchant_id +
            order_id +
            payhere_amount +
            payhere_currency +
            status_code +
            crypto
                .createHash("md5")
                .update(merchant_secret)
                .digest("hex")
                .toUpperCase()
        )
        .digest("hex")
        .toUpperCase();
    if (local_md5sig === md5sig && status_code == "2") {
        res.sendStatus(200);
    } else {
        res.sendStatus(400);
    }
}

exports.getAttendenceCount = async (req, res) => {
    try {
        const id = req.params.id;
        const count = await ticketService.getAttendenceCount(id);
        res.status(200).json(count);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.getAbsentCount = async (req, res) => {
    try {
        const id = req.params.id;
        const count = await ticketService.getAbsentCount(id);
        res.status(200).json(count);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.searchAllUpcomingEvents = async (req, res) => {
    try {
        const {username='',title = '', page = 1, limit = 10 } = req.query;
        const events = await ticketService.searchAllUpcomingEvents(username,title,page,limit);
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
