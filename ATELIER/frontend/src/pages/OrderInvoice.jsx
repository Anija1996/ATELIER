
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/profile.css";

export default function OrderInvoice() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const token = localStorage.getItem("token");

                if (!token) {
                    navigate("/signin");
                    return;
                }

                const response = await axios.get(
                    `${import.meta.env.VITE_API_URL}/api/orders/my`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const orders = response.data.orders || [];

                const foundOrder = orders.find(
                    (item) => String(item._id) === String(id)
                );

                setOrder(foundOrder || null);
            } catch (error) {
                console.error("Failed to fetch invoice:", error);
                setOrder(null);
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [id, navigate]);

    if (loading) {
        return (
            <main className="profile-page profile-guest">
                <h1>Loading Invoice...</h1>
            </main>
        );
    }

    if (!order) {
        return (
            <main className="profile-page profile-guest">
                <h1>Order Not Found</h1>
                <p>
                    We couldn't find the requested order.
                </p>
                <button
                    type="button"
                    className="primary-button"
                    onClick={() => navigate("/profile")}
                >
                    BACK TO MY ACCOUNT
                </button>
            </main>
        );
    }

    const delivery = order.delivery || {};

    const formatPrice = (price) =>
        `$${Number(price || 0).toFixed(2)}`;

    return (
        <main className="profile-page">
            <div className="profile-mobile-header">
                <button
                    type="button"
                    className="profile-back-button"
                    onClick={() => navigate(-1)}
                    aria-label="Go back"
                >
                    ←
                </button>

                <h1>Invoice</h1>
            </div>

            <section className="profile-desktop-header">
                <h1>Order Invoice</h1>
                <p>Thank you for your order.</p>
            </section>

            <section className="invoice-page">
                <div className="invoice-header">
                    <div>
                        <h2>ATELIER</h2>
                        <p>ORDER INVOICE</p>
                    </div>

                    <div className="invoice-order-info">
                        <strong>
                            ORDER #{order._id}
                        </strong>

                        <span>
                            {order.createdAt
                                ? new Date(
                                    order.createdAt
                                ).toLocaleDateString()
                                : ""}
                        </span>

                        <span>
                            {order.status || "pending"}
                        </span>
                    </div>
                </div>

                <div className="invoice-divider" />

                <div className="invoice-items">
                    {order.items?.map((item, index) => (
                        <article
                            className="invoice-item"
                            key={`${order._id}-${index}`}
                        >
                            <div className="invoice-item-image">
                                {item.image ? (
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                    />
                                ) : (
                                    <div />
                                )}
                            </div>

                            <div className="invoice-item-details">
                                <h3>{item.name}</h3>

                                {item.color && (
                                    <p>Color: {item.color}</p>
                                )}

                                {item.size && (
                                    <p>Size: {item.size}</p>
                                )}

                                <p>Quantity: {item.quantity}</p>
                            </div>

                            <strong className="invoice-item-price">
                                {formatPrice(
                                    item.price * item.quantity
                                )}
                            </strong>
                        </article>
                    ))}
                </div>

                <div className="invoice-divider" />

                <div className="invoice-total">
                    <span>Subtotal</span>
                    <strong>{formatPrice(order.subtotal)}</strong>
                </div>

                <div className="invoice-total">
                    <span>Discount</span>
                    <strong>
                        -{formatPrice(order.discount)}
                    </strong>
                </div>

                <div className="invoice-total">
                    <span>Tax</span>
                    <strong>{formatPrice(order.tax)}</strong>
                </div>

                <div className="invoice-total">
                    <span>Shipping</span>
                    <strong>{formatPrice(order.shipping)}</strong>
                </div>

                <div className="invoice-total">
                    <span>TOTAL</span>
                    <strong>
                        {formatPrice(order.totalAmount)}
                    </strong>
                </div>

                <div className="invoice-divider" />

                <div className="invoice-delivery">
                    <h3>DELIVERY DETAILS</h3>

                    <p>
                        {delivery.firstName} {delivery.lastName}
                    </p>

                    <p>{delivery.email}</p>
                    <p>{delivery.street}</p>
                    <p>
                        {delivery.city}, {delivery.postal}
                    </p>
                </div>

                <div className="invoice-actions">
                    <button
                        type="button"
                        className="primary-button"
                        onClick={() => navigate("/profile")}
                    >
                        BACK TO MY ACCOUNT
                    </button>
                </div>
            </section>
        </main>
    );
}
