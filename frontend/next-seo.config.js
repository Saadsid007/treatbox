const SEO = {
  titleTemplate: '%s | TreatBox',
  defaultTitle: "TreatBox - Delicious Food Delivered in Noida",
  description:
    "TreatBox offers fresh and tasty food delivered straight to your doorstep in Noida. Explore our wide range of dishes, from delicious starters to heartwarming main courses, and enjoy the best flavors in town.",
  keywords: ['food delivery', 'Noida food', 'online food order', 'delicious treats', 'TreatBox', 'home delivery food', 'bakery in noida', 'cakes noida'],
  authors: [{ name: 'TreatBox', url: 'https://www.treatbox.in' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.treatbox.in/',
    siteName: 'TreatBox',
    title: 'TreatBox - Delicious Food Delivered in Noida',
    description: 'Fresh and tasty food delivered straight to your doorstep in Noida.',
    images: [
      {
        url: 'https://www.treatbox.in/og-image.jpg', // <- isko baad me actual image dalna
        width: 1200,
        height: 630,
        alt: 'TreatBox - Delicious Food',
      },
    ],
  },
  twitter: {
    handle: '@treatbox',
    site: '@treatbox',
    cardType: 'summary_large_image',
  },
};

export default SEO;
