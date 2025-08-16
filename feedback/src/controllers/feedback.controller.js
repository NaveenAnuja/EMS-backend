const service = require("../services/feedback.service")


exports.getFeedback = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    
    const feedbackData = await service.getFeedback(page, limit);
    return res.status(200).json(feedbackData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.sendFeedback = async (req, res, next) => {
  try {
    const { eventId, eventName, attendeeName, content, starCount, date, time } = req.body;

    if (!eventId || !eventName || !attendeeName || !content || starCount === undefined) {
      const error = new Error("Missing required fields");
      error.status = 400;
      throw error;

    }

    const newFeedback = await service.sendFeedback({
      eventId,
      eventName,
      attendeeName,
      content,
      starCount,
      date: date || new Date().toISOString().split("T")[0],
      time: time || new Date().toTimeString().split(" ")[0],
    });

    return res.status(201).json({ message: "Feedback submitted successfully", feedback: newFeedback });
  } catch (error) {
    next(error);
  }
}
