import Visitor from "../models/visitor.model.js";
import { sendNewVisitorEmail } from "../services/email.service.js";
import { UAParser } from "ua-parser-js";

// =====================================================
// Store Visitor Data in MongoDB
// =====================================================
export const storeVisitor = async (req, res) => {
  // Generate the date
  const now = new Date();

  // User Agent
  const userAgent = req.headers["user-agent"];
  const parser = new UAParser(userAgent);
  const result = parser.getResult();

  // Visitor Data
  const { visitorId, source } = req.body;
  const browser = result.browser.name;

  const device = result.device.model;
  const deviceType = result.device.type;

  const os = result.os.name;
  const osVersion = result.os.version;

  const ipAddress = req.ip;
  let location = {};
  let network, postal, timezone;

  // Format date for Email
  const formattedDate = now.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  // Ignore automated browsers, bots, and crawlers =============================
  const suspiciousPatterns = [
    "headless",
    "bot",
    "crawler",
    "spider",
    "slurp",
    "curl",
    "wget",
    "python-requests",
    "axios",
    "scrapy",
    "playwright",
    "puppeteer"
  ];

  const isAutomated = suspiciousPatterns.some(pattern =>
    userAgent.toLowerCase().includes(pattern)
  );

  if (isAutomated) {
    return res.status(400).json({ message: "Automated browser ignored." });
  }

  // Check if the visitor already exists
  const visitor = await Visitor.findOne({ visitorId });

  if (!visitor) {
    // Fetch data from IP address
    try {
      const response = await fetch(`https://ipinfo.io/${ipAddress}/json?token=${process.env.IPINFO_TOKEN}`);
      if (!response.ok) {
        throw new Error(`Location API failed: ${response.status}`);
      }
      const locationData = await response.json();

      console.log("Location API status:", response.status);
      console.log("Location API response:", locationData);

      location = {
        country: locationData.country,
        region: locationData.region,
        city: locationData.city,
      };

      network = locationData.org;
      postal = locationData.postal;
      timezone = locationData.timezone;
    } catch (error) {
      console.error("Failed to get visitor location:", error);
    }

    const visitorData = {
      visitorId,
      firstVisit: now,
      lastVisit: now,
      visitCount: 1,
      ipAddress,
      location,
      ...(source && { source }),
      ...(browser && { browser }),
      ...(os && { os }),
      ...(osVersion && { osVersion }),
      ...(device && { device }),
      ...(deviceType && { deviceType }),
      ...(network && { network }),
      ...(postal && { postal }),
      ...(timezone && { timezone })
    }

    await Visitor.create(visitorData);
    await sendNewVisitorEmail(formattedDate, location, device, deviceType, os, browser, network, postal, timezone, source);

    return res.status(200).json({ message: "Visitor data recorded successfully!" });
  }

  const updateVisitor = {
    lastVisit: now,
    visitCount: visitor.visitCount + 1
  };

  await Visitor.findOneAndUpdate({ visitorId }, updateVisitor);
  return res.status(200).json({ message: "Visitor data updated successfully!" });
}


// =====================================================
// Send Visitor Count to Client
// =====================================================
export const getVisitor = async (req, res) => {
  try {
    const uniqueVisitors = await Visitor.countDocuments();
    return res.status(200).json({ message: "Unique visitors fetched!", uniqueVisitors });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error!", error });
  }
}
