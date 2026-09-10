import Order from '../models/Order.js';
import Product from '../models/Product.js';

/**
 * Helper to generate unique sequential order numbers like ORD006
 */
const generateOrderNumber = async () => {
  const lastOrder = await Order.findOne({ orderNumber: /^ORD\d+$/ }).sort({ orderNumber: -1 });
  let nextNumber = 1;
  if (lastOrder && lastOrder.orderNumber) {
    const parsed = parseInt(lastOrder.orderNumber.replace('ORD', ''), 10);
    if (!isNaN(parsed)) {
      nextNumber = parsed + 1;
    }
  }
  return `ORD${nextNumber.toString().padStart(3, '0')}`;
};

/**
 * @desc    Create new order with inventory stock validation and decrement
 * @route   POST /api/orders
 * @access  Private (Customer)
 */
export const createOrder = async (req, res, next) => {
  try {
    const { orderItems, shippingAddress, paymentMethod = 'Demo Payment' } = req.body;

    // 1. Validate order items
    if (!orderItems || !Array.isArray(orderItems) || orderItems.length === 0) {
      res.status(400);
      throw new Error('No order items provided');
    }

    // 2. Validate shipping address
    if (
      !shippingAddress ||
      !shippingAddress.fullName ||
      !shippingAddress.address ||
      !shippingAddress.city ||
      !shippingAddress.postalCode
    ) {
      res.status(400);
      throw new Error('Please provide complete shipping address details');
    }

    // 3. Verify stock availability and calculate verified prices
    const validatedItems = [];
    let itemsPrice = 0;

    for (const item of orderItems) {
      const product = await Product.findById(item.product);

      if (!product) {
        res.status(404);
        throw new Error(`Product not found: ${item.name || item.product}`);
      }

      if (product.stock < item.quantity) {
        res.status(400);
        throw new Error(
          `Insufficient stock for "${product.name}". Only ${product.stock} available in inventory.`
        );
      }

      // Add to validated list
      validatedItems.push({
        product: product._id,
        name: product.name,
        image: product.images[0] || item.image,
        price: product.price,
        quantity: item.quantity,
      });

      itemsPrice += product.price * item.quantity;
    }

    // 4. Calculate totals
    const shippingPrice = itemsPrice > 100 ? 0.0 : 5.0; // Free shipping over $100
    const totalPrice = Number((itemsPrice + shippingPrice).toFixed(2));

    // 5. Generate unique order number
    const orderNumber = await generateOrderNumber();

    // 6. Save Order
    const order = await Order.create({
      orderNumber,
      user: req.user._id,
      orderItems: validatedItems,
      shippingAddress: {
        fullName: shippingAddress.fullName,
        email: shippingAddress.email || req.user.email,
        phone: shippingAddress.phone || req.user.phone || '',
        address: shippingAddress.address,
        city: shippingAddress.city,
        state: shippingAddress.state || '',
        postalCode: shippingAddress.postalCode,
      },
      paymentMethod,
      itemsPrice: Number(itemsPrice.toFixed(2)),
      shippingPrice,
      totalPrice,
      isPaid: true,
      paidAt: new Date(),
      status: 'Pending',
    });

    // 7. Decrement inventory stock
    for (const item of validatedItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      order,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get orders for the logged-in customer (with optional status filter)
 * @route   GET /api/orders/my-orders
 * @access  Private (Customer)
 */
export const getMyOrders = async (req, res, next) => {
  try {
    const { status } = req.query;
    const query = { user: req.user._id };

    if (status && status !== 'All Orders' && status !== 'all') {
      query.status = status;
    }

    const orders = await Order.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get order details by ID
 * @route   GET /api/orders/:id
 * @access  Private (Customer / Admin)
 */
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('orderItems.product', 'name images');

    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }

    // Authorize: customer must own the order, or user must be an admin
    if (
      order.user._id.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      res.status(403);
      throw new Error('Not authorized to view this order');
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all orders across system (with optional status filter)
 * @route   GET /api/orders
 * @access  Private/Admin
 */
export const getAllOrders = async (req, res, next) => {
  try {
    const { status } = req.query;
    const query = {};

    if (status && status !== 'All Orders' && status !== 'all') {
      query.status = status;
    }

    const orders = await Order.find(query)
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update order status (Pending -> Processing -> Shipped -> Delivered / Cancelled)
 * @route   PUT /api/orders/:id/status
 * @access  Private/Admin
 */
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

    if (!status || !validStatuses.includes(status)) {
      res.status(400);
      throw new Error(`Invalid status. Allowed values: ${validStatuses.join(', ')}`);
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }

    const previousStatus = order.status;
    order.status = status;

    if (status === 'Delivered') {
      order.deliveredAt = new Date();
    }

    // If order is newly cancelled, restore product inventory stock
    if (status === 'Cancelled' && previousStatus !== 'Cancelled') {
      for (const item of order.orderItems) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity },
        });
      }
    }

    const updatedOrder = await order.save();

    res.status(200).json({
      success: true,
      message: `Order status updated to ${status}`,
      order: updatedOrder,
    });
  } catch (error) {
    next(error);
  }
};
