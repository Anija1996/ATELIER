import Order from "../models/Order.js";

// POST /api/orders
export const createOrder = async (req, res, next) => {
    try {
        const { items } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Order must contain at least one item"
            });
        }

        let totalAmount = 0;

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

            totalAmount += item.quantity * item.price;
        }

        const order = await Order.create({
            userId: req.user._id,
            items,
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
