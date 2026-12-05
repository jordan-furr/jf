// Quilts for sale. Set `sold: true` to show SOLD and disable checkout.
// `id` is a Stripe Price ID (price_...) or Product ID (prod_...).
// With a Product ID, `amount` (in cents) is charged.
export const quilts = {
  orange: {
    name: "Orange",
    image: "/boat.JPG",
    price: "$250",
    size: '23"x12.5"',
    id: "price_1UjLiLDmpUhmwBg07eMeSNnh",
    amount: 25000,
    sold: false,
  },
  light: {
    name: "Light",
    image: "/triangle.JPG",
    price: "$220",
    size: '21"x11"',
    id: "price_1UjLjXDmpUhmwBg0O0rLUJRe",
    amount: 22000,
    sold: false,
  },
};

export type QuiltKey = keyof typeof quilts;
