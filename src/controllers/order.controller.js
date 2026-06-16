import * as orderService from '../services/order.services.js';

export const createOrder = async (req, res) => {
  try {
    await orderService.createOrderService(req.body);
    return res.json({
      message: "Order placed successfully"
    });
  } catch (error) {
    if (error.message === "Insufficient stock") {
      return res.json({
        message: "Insufficient stock"
      });
    }
    
    if (error.message === "Product not found") {
      return res.json({
        message: "Product not found"
      });
    }
    return res.json({
      message: error.message
    });
  }
};

export const getOrders = async (req, res) => {
  try {
    const orders = await orderService.getOrdersService();
    return res.json(orders);
  } catch (error) {
    return res.json({
      message: error.message
    });
  }
};