/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const { setGlobalOptions } = require("firebase-functions/v2");
const { onRequest } = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const admin = require("firebase-admin");
admin.initializeApp();

const cors = require("cors")({ origin: true });

const functions = require('firebase-functions');
const sgMail = require('@sendgrid/mail');

try {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY || functions.config().sendgrid.key);
} catch (e) {
    logger.error("SendGrid init error:", e);
}

exports.countrecipes = onRequest((req, res) => {
    cors(req, res, async () => {
        try {
            const recipesCollection = admin.firestore().collection("Recipes");
            const snapshot = await recipesCollection.get();
            const count = snapshot.size;

            res.status(200).send({ count });
        } catch (error) {
            console.error("Error counting recipes:", error.message);
            res.status(500).send("Error counting recipes");
        }
    });
});

exports.sendEmail = onRequest(async (req, res) => {
    // Handle CORS manually to support preflight requests
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.set("Access-Control-Allow-Headers", "Content-Type");

    // Handle preflight OPTIONS request
    if (req.method === "OPTIONS") {
        return res.status(204).send(""); // No content
    }
    // cors(req, res, async () => {
    try {
        const { to, subject, text, html, attachment } = req.body;

        if (!to || !subject || !text) {
            return res.status(400).send("Missing required fields");
        }

        const msg = {
            to,
            from: "yushuwang54@gmail.com",
            subject,
            text,
            html: html || `<p>${text}</p>`,
        };

        // If an attachment is provided (Base64)
        if (attachment) {
            msg.attachments = [
                {
                    content: attachment.content,
                    filename: attachment.filename,
                    type: attachment.type,
                    disposition: "attachment",
                },
            ];
        }

        await sgMail.send(msg);
        logger.info("Email sent successfully to:", to);
        res.status(200).send({ message: "Email sent successfully!" });
    } catch (error) {
        logger.error("Error sending email:", error);
        res.status(500).send({ error: "Failed to send email" });
    }
    // });
});

// For cost control, you can set the maximum number of containers that can be
// running at the same time. This helps mitigate the impact of unexpected
// traffic spikes by instead downgrading performance. This limit is a
// per-function limit. You can override the limit for each function using the
// `maxInstances` option in the function's options, e.g.
// `onRequest({ maxInstances: 5 }, (req, res) => { ... })`.
// NOTE: setGlobalOptions does not apply to functions using the v1 API. V1
// functions should each use functions.runWith({ maxInstances: 10 }) instead.
// In the v1 API, each function can only serve one request per container, so
// this will be the maximum concurrent request count.
setGlobalOptions({ maxInstances: 10 });

// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

// exports.helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });
