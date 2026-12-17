

// ================================================================
// Send New Visitor's Data through WhatsApp with Meta WhatsApp Cloud API
// ================================================================

export const sendWhatsAppNotification = async (formattedDate, location = {}, device, deviceType, os, browser, network, postal, timezone, source) => {
  // Support multiple possible shapes: { city, region, country } or { location: { city,... } }
  const city = location?.city || location?.location?.city || location?.city_name || location?.cityName || "Unknown city";
  const region = location?.region || location?.location?.region || location?.regionName || "Unknown region";
  const country = location?.country || location?.location?.country || location?.country_name || location?.countryCode || "Unknown country";

  const messageBody = `👤 NEW PORTFOLIO VISITOR!
  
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

    _Portfolio Visitor Tracking System_`;

  try {
    const response = await fetch(
      `https://graph.facebook.com/${process.env.WHATSAPP_API_VERSION}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: process.env.WHATSAPP_RECIPIENT_NUMBER,
          type: "text",
          text: {
            body: messageBody
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "WhatsApp API request failed");
    }

    console.log("WhatsApp message sent:", data.messages?.[0]?.id);
    return data;

  } catch (error) {
    console.error("WhatsApp notification error:", error.message);
    throw error;
  }
}
