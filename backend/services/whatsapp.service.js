import twilio from "twilio";


// ==============================================
// Send WhatsApp notification using Twilio API
// ==============================================

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_API_KEY);

export const sendWhatsAppNotification = async (formattedDate, location = {}, device, deviceType, os, browser, network, postal, timezone, source) => {
  // Support multiple possible shapes: { city, region, country } or { location: { city,... } }
  const city = location?.city || location?.location?.city || location?.city_name || location?.cityName || "Unknown city";
  const region = location?.region || location?.location?.region || location?.regionName || "Unknown region";
  const country = location?.country || location?.location?.country || location?.country_name || location?.countryCode || "Unknown country";

  try {
    const message = await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: process.env.MY_WHATSAPP_NUMBER,
      body: `*👤 NEW PORTFOLIO VISITOR!*

━━━━━━━━━━━━━━

🕒 *Date:* ${formattedDate}

📍 *Location:* ${city}, ${region}, ${country}

📱 *Device:* ${device || "Unknown"}

⚙️ *Device Type:* ${deviceType || "Unknown"}

💻 *OS:* ${os || "Unknown"}

🌐 *Browser:* ${browser || "Unknown"}

📡 *Network:* ${network || "Unknown"}

📮 *Postal:* ${postal || "Unknown"}

🕐 *Timezone:* ${timezone || "Unknown"}

🛸 *Source:* ${source || "Direct Visit"}

━━━━━━━━━━━━━━

_Portfolio Visitor Tracking System_`
    });
    console.log("WhatsApp message sent:", message.sid);
    return message;
  } catch (error) {
    console.error("WhatsApp notification failed:", error.message);
    throw error;
  }
}