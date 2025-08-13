import axios from "axios";
const API_BASE = "http://localhost:5000/api/item/add-new-item";
export const addItem = async (itemData) => {
  return await axios.post(API_BASE, itemData);
};
