
const models = require("../models/feedback.model");

exports.getFeedback = async (page, limit) => {
    try {
        const offset = (page - 1) * limit;
        const { count, rows: feedbacks } = await models.findAndCountAll({
          
            limit,
            offset
        });
        return {
            success: true,
            feedbacks,
            pagination: {
                total: count,
                page,
                totalPages: Math.ceil(count / limit)
            }
        }
   
    } catch (error) {
        console.error('Error in find events', error);
        return { success: false, error: error.message };

    }

}

exports.sendFeedback = async (feedbackData) => {
    try {
        return await models.create(feedbackData);
    } catch (error) {
        console.error('Error in find events', error);
        return { success: false, error: error.message };
    }

}

