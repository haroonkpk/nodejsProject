import Order from '../models/order.model.js';
import Headset from '../models/headset.model.js';
import mongoose from 'mongoose';

export const createOrderService = async (orderData) => {




  const { userId, productId, quantity } = orderData;




  if (!userId) {
    throw new Error("user ID is required");
  }
  if (!productId) {
    throw new Error("product Id is required");
  }
  if (!quantity || quantity <= 0) {
    throw new Error("quantity must be greater than zero");
  }



  const product = await Headset.findById(productId);
  if (!product) {
    throw new Error("Product not found");
  }

  if (product.quantity < quantity) {
    throw new Error("Insufficient stock");
  }

  product.quantity = product.quantity - quantity;

  await product.save();

  const order = new Order({
    userId,
    productId,
    quantity
  });

  await order.save();

  return order;
};



export const getOrdersService = async () => {
  return await Order.find({}).populate('productId');
};


