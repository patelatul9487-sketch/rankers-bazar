export const addProductToCart = (user, product) => {
    const cart = [...(user.cart ?? [])];
    const itemIndex = cart.findIndex(
        (item) => String(item.product.id) === String(product.id)
    );

    if (itemIndex === -1) {
        cart.push({ product, quantity: 1 });
    } else {
        cart[itemIndex] = {
            ...cart[itemIndex],
            quantity: cart[itemIndex].quantity + 1,
        };
    }

    return { ...user, cart };
};
