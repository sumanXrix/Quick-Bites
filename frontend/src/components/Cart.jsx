function Cart({
    cart,
    onIncrease,
    onDecrease,
    onRemove
}) {

    const total = cart.reduce(
        (sum, item) => {

            return sum +
                item.price * item.quantity;

        },
        0
    );


    return (
        <section className="cart-section">

            <div className="section-heading">

                <p className="section-label">
                    Your Order
                </p>

                <h2>
                    Shopping Cart
                </h2>

            </div>


            {cart.length === 0 ? (

                <p className="empty-cart">
                    Your cart is empty.
                </p>

            ) : (

                <div className="cart-container">

                    {cart.map((item) => (

                        <div
                            className="cart-item"
                            key={item.id}
                        >

                            <div className="cart-item-info">

                                <span className="cart-item-image">
                                    {item.image}
                                </span>

                                <div>

                                    <h3>
                                        {item.name}
                                    </h3>

                                    <p>
                                        ₹{item.price}
                                    </p>

                                </div>

                            </div>


                            <div className="quantity-controls">

                                <button
                                    onClick={() =>
                                        onDecrease(item.id)
                                    }
                                >
                                    −
                                </button>

                                <span>
                                    {item.quantity}
                                </span>

                                <button
                                    onClick={() =>
                                        onIncrease(item.id)
                                    }
                                >
                                    +
                                </button>

                            </div>


                            <strong>
                                ₹{item.price * item.quantity}
                            </strong>


                            <button
                                className="remove-button"
                                onClick={() =>
                                    onRemove(item.id)
                                }
                            >
                                Remove
                            </button>

                        </div>

                    ))}


                    <div className="cart-total">

                        <h2>
                            Total: ₹{total}
                        </h2>

                        <button className="primary-button">
                            Checkout
                        </button>

                    </div>

                </div>

            )}

        </section>
    );
}

export default Cart;