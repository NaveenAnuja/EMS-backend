const EventService = require('../services/event.service');
const s3 = require("../config/s3");
const { Upload } = require("@aws-sdk/lib-storage");

exports.updateEvent = async (req, res, next) => {
  try {
    const {
      id,
      eventTitle,
      eventType,
      eventDescription,
      eventKeywords,
      eventStartDate,
      eventStartTime,
      eventEndTime,
      eventLocation,
      eventBanner,
      eventCapacity,
      vipticketPrice,
      genaralticketPrice,
      organizerName,
    } = req.body;

    let bannerUrl = eventBanner;

    if (req.file) {
      const fileName = `uploads/${Date.now()}_${req.file.originalname}`;

      const upload = new Upload({
        client: s3,
        params: {
          Bucket: process.env.S3_BUCKET_NAME,
          Key: fileName,
          Body: req.file.buffer,
          ContentType: req.file.mimetype,

        },
      });

      const uploadResult = await upload.done();
      bannerUrl = uploadResult.Location;

    }

    const eventData = {
      id,
      eventTitle: eventTitle,
      eventType: eventType,
      eventDescription: eventDescription,
      eventKeywords: eventKeywords,
      eventStartDate: eventStartDate,
      eventStartTime: eventStartTime,
      eventEndTime: eventEndTime,
      eventLocation: eventLocation,
      eventCapacity: Number(eventCapacity),
      eventBanner: bannerUrl,
      vipticketPrice,
      genaralticketPrice,
      eventStatus: "pending",
      organizerName: organizerName
    };


    const response = await EventService.updateEventService(id, eventData);


    if (response === "Another event already created on  this date") {
      const error = new Error();
      error.status = 400;
      error.message = response;
      throw error;

    } else {
      return res.status(200).json({ message: "Event updated successfully" });
    }
  } catch (error) {
    next(error);
  }
}


exports.createEvent = async (req, res, next) => {
  try {
    const {
      title,
      type,
      description,
      tags,
      startDate,
      startTime,
      endTime,
      location,
      capacity,
      vipticketPrice,
      genaralticketPrice,
      username,
    } = req.body;

    if (!req.file) {
      const error = new Error("No file uploaded");
      error.status = 400;
      throw error;
    }


    const fileName = `uploads/${Date.now()}_${req.file.originalname}`;

    const upload = new Upload({
      client: s3,
      params: {
        Bucket: process.env.S3_BUCKET_NAME,
        Key: fileName,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,

      },
    });
    const uploadResult = await upload.done();
    const eventBanner = uploadResult.Location;
    const eventData = {
      eventTitle: title,
      eventType: type,
      eventDescription: description,
      eventKeywords: tags,
      eventStartDate: startDate,
      eventStartTime: startTime,
      eventEndTime: endTime,
      eventLocation: location,
      eventCapacity: Number(capacity),
      eventBanner,
      vipticketPrice,
      genaralticketPrice,
      eventStatus: "pending",
      organizerName: username
    };


    const response = await EventService.createEventService(eventData);

    if (response === "event already created on  this date") {
      const error = new Error();
      error.status = 404;
      error.message = "response"
      throw error;
    } else {
      return res.status(201).json({ message: "Event created successfully" });
    }
  } catch (error) {
    next(error);
  }
}
exports.getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const events = await EventService.getEvents(page, limit);
    return res.status(200).json(events);
  } catch (error) {
    console.error("Error in getOngoingEventFilterByOrganizer:", error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message || 'Unknown error occurred',
    });
  }


}

exports.approve = async (req, res) => {
  try {
    await EventService.approveEvent(req.params.id);
    return res.status(200).json({ message: "Event approved" });
  } catch (error) {
    console.error("Error in getOngoingEventFilterByOrganizer:", error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message || 'Unknown error occurred',
    });
  }

}

exports.reject = async (req, res) => {
  try {
    await EventService.rejectEvent(req.params.id);
    return res.status(200).json({ message: "Event rejected" });
  } catch (error) {
    console.error("Error in getOngoingEventFilterByOrganizer:", error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message || 'Unknown error occurred',
    });
  }

}

exports.findByOrganizerUserName = async (req, res) => {
  try {
    const username = req.params.userName;
    const events = await EventService.findByOrganizerUserName(username);

    if (!events || events.length === 0) {
      return res.status(404).json({ message: "No events found for this organizer" });
    }
    return res.status(200).json(events);
  } catch (error) {
    console.error("Error in getOngoingEventFilterByOrganizer:", error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message || 'Unknown error occurred',
    });
  }
}

exports.updateAvaialbleSheets = async (req, res) => {
  try {
    const eventId = req.params.id;
    await EventService.updateAvailableSheets(eventId);
    return res.status(200).json({ message: "Available sheets updated successfully" });
  } catch (error) {
    console.error("Error updating available sheets:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
}

exports.getOngoingEventFilterByOrganizer = async (req, res) => {
  try {
    const username = req.params.userName;
    const events = await EventService.getOngoingEventFilterByOrganizer(username);

    if (!events || events.length === 0) {
      return res.status(200).json({ message: "No events found for this organizer" });
    }
    return res.status(200).json(events);
  } catch (error) {
    console.error("Error in getOngoingEventFilterByOrganizer:", error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message || 'Unknown error occurred',
    });
  }
}


exports.filterEventsByApproved = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const events = await EventService.filterEventsByApproved(page, limit);
    return res.status(200).json(events);
  } catch (error) {
    console.error("Error in getEventFilterBYApproved", error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message || 'Unknown error occurred',
    });
  }
}
exports.searchAllEventsUpcomigForAttndee = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const title = req.query.title || '';
    
    const events = await EventService.searchAllEventsUpcomigForAttndee(title, page, limit);
    
    return res.status(200).json(events);
  } catch (error) {
    console.error("Error in getEventFilterBYApproved", error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message || 'Unknown error occurred',
    });
  }
};
exports.searchAllUpcomingEventsByOragnizer = async (req, res) => {
  try {
    const username = req.query.username;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const title = req.query.title || '';
    const events = await EventService.searchAllUpcomingEventsByOragnizer(username,title,page,limit);
    return res.status(200).json(events);
  } catch (error) {
    console.error("Error in getEventFilterBYApproved", error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message || 'Unknown error occurred',
    });
  }
}

exports.searchAllEventsForAdmin=async (req,res)=>{
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const title = req.query.title || '';
    const events = await EventService.searchAllEventsForAdmin(title,page,limit);
    return res.status(200).json(events);
  } catch (error) {
     res.status(500).json({
      error: 'Internal Server Error',
      message: error.message || 'Unknown error occurred',
    });
  }
}