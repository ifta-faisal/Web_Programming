const Settings = require('../models/Settings');
const mongoose = require('mongoose');

const isDbConnected = () => mongoose.connection.readyState === 1;

let localSettings = {};

exports.getSettings = async (req, res) => {
    try {
        if (!isDbConnected()) {
            return res.status(200).json(localSettings);
        }
        const settings = await Settings.find();
        const settingsObj = {};
        settings.forEach(s => settingsObj[s.key] = s.value);
        res.status(200).json(settingsObj);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching settings' });
    }
};

exports.updateSetting = async (req, res) => {
    try {
        const { key } = req.params;
        const { value } = req.body;
        
        if (!isDbConnected()) {
            localSettings[key] = value;
            return res.status(200).json({ message: 'Updated', value });
        }
        
        await Settings.findOneAndUpdate({ key }, { value }, { upsert: true, new: true });
        res.status(200).json({ message: 'Updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error updating setting' });
    }
};
