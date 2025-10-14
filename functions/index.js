/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const { setGlobalOptions } = require("firebase-functions");
const { onRequest } = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const admin = require("firebase-admin");
admin.initializeApp();

const cors = require("cors")({ origin: true });

const functions = require("firebase-functions");
const sgMail = require("@sendgrid/mail");
try {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY || functions.config().sendgrid.key);
} catch (e) {
    logger.error("SendGrid init error:", e);
}
exports.sendContact = onRequest({ cors: true, secrets: ['SENDGRID_API_KEY'] }, async (req, res) => {
    // Handle CORS manually to support preflight requests
    // res.set("Access-Control-Allow-Origin", "*");
    // res.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    // res.set("Access-Control-Allow-Headers", "Content-Type");

    // Handle preflight OPTIONS request
    // if (req.method === "OPTIONS") {
    //     return res.status(204).send(""); // No content
    // }
    return cors(req, res, async () => {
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
    });
});
// sgMail.setApiKey(functions.config().sendgrid.key);


// exports.sendContact = functions.https.onRequest(async (req, res) => {
//     res.set("Access-Control-Allow-Origin", "*");
//     res.set("Access-Control-Allow-Methods", "POST");
//     res.set("Access-Control-Allow-Headers", "Content-Type");

//     if (req.method === "OPTIONS") return res.status(204).send("");
//     if (req.method !== "POST")
//         return res.status(405).send("Only POST requests are allowed");

//     const { name, subject, text, recipient } = req.body;

//     if (!recipient) {
//         return res
//             .status(400)
//             .send({ success: false, error: "Recipient email is required" });
//     }

//     const msg = {
//         to: recipient,
//         from: "yushuwang54@gmail.com",
//         subject: `New Enquiry from ${name}`,
//         text: `
//       Subject: ${subject}
//       text: ${text}
//     `,
//     };

//     try {
//         await sgMail.send(msg);
//         return res
//             .status(200)
//             .send({ success: true, message: "Email sent successfully" });
//     } catch (error) {
//         console.error("SendGrid error:", error);
//         return res.status(500).send({ success: false, error: error.message });
//     }
// });


// exports.countrecipes = onRequest((req, res) => {
//     cors(req, res, async () => {
//         try {
//             const recipesCollection = admin.firestore().collection("Recipes");
//             const snapshot = await recipesCollection.get();
//             const count = snapshot.size;

//             res.status(200).send({ count });
//         } catch (error) {
//             console.error("Error counting recipes:", error.message);
//             res.status(500).send("Error counting recipes");
//         }
//     });
// });

// Get all appointments (for FullCalendar)
// exports.getAppointments = onRequest((req, res) => {
//     cors(req, res, async () => {
//         try {
//             const snapshot = await admin.firestore().collection("users/${userId}/appointments").get();
//             const appointments = snapshot.docs.map(doc => ({
//                 id: doc.id,
//                 ...doc.data(),
//             }));

//             res.status(200).json(appointments);
//         } catch (error) {
//             console.error("Error fetching appointments:", error.message);
//             res.status(500).json({ error: "Error fetching appointments" });
//         }
//     });
// });

// Create a new appointment (with conflict check)
// exports.createAppointment = onRequest((req, res) => {
//     cors(req, res, async () => {
//         try {
//             const { userId, eventId, date, startTime, endTime } = req.body;

//             if (!userId || !date || !startTime || !endTime) {
//                 return res.status(400).json({ error: "Missing required fields" });
//             }

//             const appointmentsRef = admin.firestore().collection("users/${userId}/appointments");

//             // Check for conflict: same date and overlapping times
//             const snapshot = await appointmentsRef
//                 .where("date", "==", date)
//                 .get();

//             const conflict = snapshot.docs.some(doc => {
//                 const appt = doc.data();
//                 // simple time overlap check
//                 return (
//                     (startTime < appt.endTime && endTime > appt.startTime)
//                 );
//             });

//             if (conflict) {
//                 return res.status(409).json({ error: "Time slot already booked" });
//             }

//             // No conflict → create appointment
//             const newAppt = {
//                 userId,
//                 eventId: eventId || null,
//                 date,
//                 startTime,
//                 endTime,
//                 status: "confirmed",
//                 createdAt: admin.firestore.FieldValue.serverTimestamp(),
//             };

//             const docRef = await appointmentsRef.add(newAppt);
//             res.status(201).json({ id: docRef.id, ...newAppt });
//         } catch (error) {
//             console.error("Error creating appointment:", error.message);
//             res.status(500).json({ error: "Error creating appointment" });
//         }
//     });
// });


setGlobalOptions({ maxInstances: 10 });

