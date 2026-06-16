import Headset from '../models/headset.model.js';







export const createHeadsetService = async (headsetData) => {
  const headset = new Headset(headsetData);
  return await headset.save();
};




export const getHeadsetsService = async () => {
  return await Headset.find({});
};
