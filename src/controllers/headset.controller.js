import * as headsetService from '../services/headset.services.js';

export const createHeadset = async (req, res) => {
  try {
    const headset = await headsetService.createHeadsetService(req.body);
    res.json(headset);
  } catch (error) {
    res.json({ error: error.message });
  }
};

export const getHeadsets = async (req, res) => {
  try {
    const headsets = await headsetService.getHeadsetsService();
    res.json(headsets);
  } catch (error) {
    res.json({ error: error.message });
  }
};
