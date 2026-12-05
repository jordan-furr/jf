// Quilts for sale. Set `sold: true` to show SOLD and disable checkout.
// `id` is a Stripe Price ID (price_...) or Product ID (prod_...).
// With a Product ID, `amount` (in cents) is charged.
export const quilts = {
  orange: {
    name: "Orange",
    image: "/boat.JPG",
    price: "$220",
    size: '23"x12.5"',
    id: "price_1UjRz4DmpUhmwBg0wFkavipB",
    amount: 22000,
    sold: false,
  },
  light: {
    name: "Light",
    image: "/triangle.JPG",
    price: "$200",
    size: '21"x11"',
    id: "price_1UjRzpDmpUhmwBg0KlPMgU7f",
    amount: 20000,
    sold: false,
  },
  window: {
    name: "Window",
    image: "/window.jpg",
    price: "$120",
    size: '12" x 13.75"',
    id: "price_1UjRswDmpUhmwBg0sBBIWjAB",
    amount: 12000,
    sold: false,
  },
};

export type QuiltKey = keyof typeof quilts;
