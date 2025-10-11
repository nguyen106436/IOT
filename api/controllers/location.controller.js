const Location = require('../models/location.model');

const locationController = { 
    // Lấy danh sách location
    getLocations: async (req, res) => {
        try {
            const locations = await Location.find();
            res.status(200).json(locations);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Tạo mới location
    createLocation: async (req, res) => {
        try {
            const location = new Location(req.body);
            const savedLocation = await location.save();
            res.status(201).json(savedLocation);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
};

module.exports = locationController;
