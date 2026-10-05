// Shop ki saari details sirf yahin badalni hain.
export const SHOP = {
  name: "AJ Traders",
  phone: "+917889607109",
  phoneDisplay: "+91 78896 07109",
  email: "Rajputakash6043@gmail.com",
  address: "Near Railway Pul, Chandwan, Chadwal",
  state: "Jammu & Kashmir - 184144",
  instagram: "https://www.instagram.com/aj_traders2200/",
  mapLink: "https://maps.app.goo.gl/cL4jzTrCaiF3umHU9",
  mapSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d107709.03485204163!2d75.19215884335938!3d32.4751701!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391c13084dedc0e3%3A0xabd349c66f4190ea!2sAJ%20TRADERS!5e0!3m2!1sen!2sin!4v1782712675163!5m2!1sen!2sin",
  hours: [
    { day: "Somvar – Shanivar", time: "9:00 AM – 7:00 PM" },
    { day: "Ravivar", time: "10:00 AM – 4:00 PM" },
  ],
};

export const telLink = `tel:${SHOP.phone}`;

export const waLink = (
  text = "Namaste AJ Traders, mujhe paint ke baare mein jaankari chahiye."
) => `https://wa.me/${SHOP.phone.replace("+", "")}?text=${encodeURIComponent(text)}`;