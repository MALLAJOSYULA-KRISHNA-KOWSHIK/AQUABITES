const PHONE_NUMBER = '919346480362';

export const openWhatsApp = (message: string) => {
  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`;
  window.open(whatsappURL, '_blank');
};

export const orderProduct = (productName: string, price: number, unit: string) => {
  const message = `Hi Aqua Bites! 🐟

I'd like to order:
• ${productName} - ₹${price}/${unit}

Please confirm availability and delivery time.

Thank you!`;
  
  openWhatsApp(message);
};

export const generalInquiry = () => {
  const message = `Hi Aqua Bites! 🐟

I'm interested in ordering fresh seafood. What's available today?`;
  
  openWhatsApp(message);
};

export const notifyMe = (productName: string) => {
  const message = `Hi Aqua Bites! 🐟

Please notify me when ${productName} is back in stock.

Thank you!`;
  
  openWhatsApp(message);
};
