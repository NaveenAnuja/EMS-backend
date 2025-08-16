const Event = require('../models/event.model');
const moment = require('moment');
const { Op } = require("sequelize")

exports.createEventService = async (eventData) => {
    try {
        const event = await Event.findOne({
            where: {
                [Op.and]: [
                    { eventStartDate: eventData.eventStartDate },
                    { organizerName: eventData.organizerName },
                    { eventStatus: 'approved' }
                ]
            }
        });
        if (event) {
            return "event already created on  this date";
        } else {
            return await Event.create(eventData);
        }
    } catch (error) {
        console.error('Error in createEvent:', error);
        return { success: false, error: error.message };

    }

}

exports.updateEventService = async (eventId, eventData) => {
    try {
        const event = await Event.findOne({
            where: {
                [Op.and]: [
                    { eventStartDate: eventData.eventStartDate },
                    { organizerName: eventData.organizerName },
                    { id: { [Op.ne]: eventId } }
                ]
            }
        });
        if (event) {
            return "Another event already created on  this date";
        } else {
            return await Event.update(eventData, { where: { id: eventId } });
        }
    } catch (error) {
        console.error('Error in updateEvent:', error);
        return { success: false, error: error.message };
    }
}
exports.getEvents = async (page, limit) => {
    try {
        const offset = (page - 1) * limit;
        const { count, rows: events } = await Event.findAndCountAll({
            limit,
            offset
        });

        if (events.length === 0) {
            throw new Error('No Events found');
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
        console.error('Error in getEvents:', error);
        return { success: false, error: error.message };
    }

}

exports.approveEvent = async (eventId) => {
    try {
        return await Event.update({ eventStatus: "approved" }, { where: { id: eventId } });
    } catch (error) {
        console.error('Error in approve:', error);
        return { success: false, error: error.message };
    }

}

exports.rejectEvent = async (eventId) => {
    try {
        return await Event.update({ eventStatus: "rejected" }, { where: { id: eventId } });
    } catch (error) {
        console.error('Error in reject:', error);
        return { success: false, error: error.message };
    }

}
exports.findByOrganizerUserName = async (username) => {
    try {
        return await Event.findAll({ where: { organizerName: username } });
    } catch (error) {
        console.error('Error in findByOrganizerUserName:', error);
        return { success: false, error: error.message };
    }
}

exports.updateAvailableSheets = async (eventId) => {
    try {
        const result = await Event.decrement('eventCapacity', {
            by: 1,
            where: { id: eventId },
        });
        return result;
    } catch (error) {
        console.error('Error updating available sheets:', error);
        throw error;
    }
}

exports.getOngoingEventFilterByOrganizer = async (username) => {
    try {

        const today = moment().format('YYYY-MM-DD');
        const event = await Event.findOne({
            where: {
                organizerName: username,
                eventStartDate: today,
                eventStatus: 'approved'
            },
        });

        return event;
    } catch (error) {
        console.error("Error fetching event:", error);
        throw error;
    }
}

exports.filterEventsByApproved = async (page , limit ) => {
    try {
        const today = moment().format('YYYY-MM-DD');
        const offset = (page - 1) * limit;

        const { rows: events, count: total } = await Event.findAndCountAll({
            where: {
                eventStartDate: {
                    [Op.gte]: today
                },
                eventStatus: 'approved'
            },
            limit,
            offset,
            order: [['eventStartDate', 'ASC']]  
        });

        return {
            events,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    } catch (error) {
        console.error("Error fetching events:", error);
        throw error;
    }
};
   
exports.searchAllEventsUpcomigForAttndee=async (title,page, limit)=>{

    try {
        const offset = (page - 1) * limit;
        const today = moment().startOf('day').toDate();
        const { rows: events, count: total } = await Event.findAndCountAll({
            where: {
                eventTitle: {
                    [Op.like]: `%${title}%`
                },
                eventStartDate: {
                    [Op.gte]: today
                },
                eventStatus: 'approved'
            },
            limit,
            offset,
            order: [['eventStartDate', 'ASC']]  
        });

        return {
            events,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    } catch (error) {
        console.error("Error fetching events:", error);
        throw error;
    }
}
exports.searchAllUpcomingEventsByOragnizer=async (username,title,page, limit)=>{   

    try {
        const offset = (page - 1) * limit;
        const today = moment().startOf('day').toDate();
        const { rows: events, count: total } = await Event.findAndCountAll({
            where: {
                organizerName: username,    
                eventTitle: {
                    [Op.like]: `%${title}%`
                },
                eventStartDate: {
                    [Op.gte]: today
                },
              
            },
            limit,
            offset,
            order: [['eventStartDate', 'ASC']]  
        });

        return {
            events,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    } catch (error) {
        console.error("Error fetching events:", error);
        throw error;
    }
 }
 exports.searchAllEventsForAdmin=async (title,page,limit)=>{
    try {
        const offset = (page - 1) * limit;
        const { rows: events, count: total } = await Event.findAndCountAll({
            where: {
                eventTitle: {
                    [Op.like]: `%${title}%`
                }
            },
            limit,
            offset,
            order: [['eventStartDate', 'ASC']]  
        });

        return {
            events,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    } catch (error) {
        console.error("Error fetching events:", error);
        throw error;
    }
 }