import { SmsClient } from "@azure/communication-sms";
import type { Express } from "express";
import type { Server } from "http";
import multer from "multer";
import path from "path";
import express from "express";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { insertCitizenSchema, insertAlertSchema } from "@shared/schema";
import { z } from "zod";
import twilio from "twilio";

// Azure Communication Services SMS client (kept for architecture, not used now)
const smsClient = new SmsClient(process.env.ACS_CONNECTION_STRING as string);

// Twilio WhatsApp client
const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID as string,
  process.env.TWILIO_AUTH_TOKEN as string
);

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
});

// Wrapper so function clearly returns Promise<Server>
export function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  return (async () => {
    // Serve uploaded photos
    app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

    // Citizen registration
    app.post(api.citizens.register.path, async (req, res) => {
      try {
        const data = insertCitizenSchema.parse(req.body);
        const citizen = await storage.createCitizen(data);
        res.status(201).json({
          message: `Successfully registered for alerts in ${citizen.state}`,
          id: citizen.id,
        });
      } catch (error) {
        if (error instanceof z.ZodError) {
          res
            .status(400)
            .json({ message: "Invalid data", details: error.errors });
        } else {
          res.status(500).json({ message: "Internal server error" });
        }
      }
    });

    // Admin login with secret key
    app.post(api.admin.login.path, async (req, res) => {
      try {
        const { key } = req.body;
        if (storage.validateAdminKey(key)) {
          (req.session as any).adminAuthenticated = true;
          res.json({ success: true });
        } else {
          res.status(401).json({ message: "Invalid Admin Key" });
        }
      } catch (error) {
        res.status(400).json({ message: "Invalid request" });
      }
    });

    // Middleware to protect admin-only routes
    const requireAdmin = (req: any, res: any, next: any) => {
      if ((req.session as any).adminAuthenticated) {
        return next();
      }
      res.status(401).json({ message: "Unauthorized" });
    };

    // Create alert (admin only) + photo upload
    app.post(
      api.alerts.create.path,
      requireAdmin,
      upload.single("photo"),
      async (req, res) => {
        try {
          if (!req.file) {
            return res.status(400).json({ message: "Photo is required" });
          }

          const rawBody = {
            ...req.body,
            age: parseInt(req.body.age, 10),
            photoUrl: `/uploads/${req.file.filename}`,
          };

          const alertData = insertAlertSchema.parse(rawBody);
          const alert = await storage.createAlert(alertData);
          const citizens = await storage.getCitizensByState(alert.state);

          const photoLink = `${req.protocol}://${req.get("host")}/view-photo/${alert.id}`;

          const smsContent = `🚨 Missing Person Alert
Name: ${alert.missingPersonName}
Age: ${alert.age}
Last Seen: ${alert.lastSeenLocation}
Description: ${alert.description}
Contact: ${alert.contactNumber}

📷 View Photo:
${photoLink}`;

          // Send WhatsApp message to each citizen via Twilio sandbox
          for (const c of citizens) {
            const toWhatsApp = c.phoneNumber.startsWith("+")
              ? `whatsapp:${c.phoneNumber}`
              : `whatsapp:+91${c.phoneNumber}`; // adjust if you store full numbers

            try {
              const result = await twilioClient.messages.create({
                from: process.env.TWILIO_WHATSAPP_NUMBER as string, // e.g. 'whatsapp:+14155238886'
                to: toWhatsApp,
                body: smsContent,
              });
              console.log("WhatsApp message sent:", result.sid);
            } catch (err) {
              console.error("Failed to send WhatsApp to", toWhatsApp, err);
            }
          }

          res.status(201).json({
            message: "Alert created and broadcasts initiated",
            alert,
            notifiedCount: citizens.length,
          });
        } catch (error) {
          if (error instanceof z.ZodError) {
            res.status(400).json({
              message: "Validation error",
              details: error.errors,
            });
          } else {
            res.status(500).json({ message: "Internal server error" });
          }
        }
      }
    );

    // Get single alert by id
    app.get("/api/alerts/:id", async (req, res) => {
      const id: number = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: "Invalid alert id" });
      }

      const alert = await storage.getAlert(id); // getAlert(id: number)
      if (!alert) {
        return res.status(404).json({ message: "Alert not found" });
      }
      res.json(alert);
    });

    // Final return so Promise<Server> is satisfied
    return httpServer;
  })();
}
