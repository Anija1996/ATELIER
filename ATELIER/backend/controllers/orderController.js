
import Order from "../models/Order.js";

// POST /api/orders
export const createOrder = async (req, res, next) => {
    try {
        const { items, delivery, discount = 0 } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Order must contain at least one item"
            });
        }

        if (
            !delivery ||
            !delivery.email ||
            !delivery.firstName ||
            !delivery.lastName ||
            !delivery.street ||
            !delivery.city ||
            !delivery.postal
        ) {
            return res.status(400).json({
                success: false,
                message: "Complete delivery details are required"
            });
        }

        let subtotal = 0;

        for (const item of items) {
            if (
                !item.name ||
                !Number.isInteger(item.quantity) ||
                item.quantity < 1 ||
                !Number.isFinite(item.price) ||
                item.price < 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid order item details"
                });
            }

            subtotal += item.quantity * item.price;
        }

        if (
            !Number.isFinite(discount) ||
            discount < 0 ||
            discount > subtotal
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid discount amount"
            });
        }

        const discountedSubtotal = subtotal - discount;
        const tax = discountedSubtotal * 0.085;
        const shipping = 0;
        const totalAmount = discountedSubtotal + tax + shipping;

        const order = await Order.create({
            userId: req.user._id,
            items,
            delivery,
            subtotal,
            discount,
            tax,
            shipping,
            totalAmount
        });

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/orders/my
export const getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({
            userId: req.user._id
        })
            .populate("userId", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });
    } catch (error) {
        next(error);
    }
};

// PUT /api/orders/:id/status
export const updateOrderStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "pending",
            "shipped",
            "delivered"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status"
            });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            {
                new: true,
                runValidators: true
            }
        ).populate("userId", "name email");

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            order
        });
    } catch (error) {
        next(error);
    }
};
