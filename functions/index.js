const { setGlobalOptions } = require("firebase-functions");
const { onRequest } = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");
const { onDocumentCreated } = require("firebase-functions/v2/firestore");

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

// function1: send contact email via SendGrid (for contact form)
exports.sendContact = onRequest({ cors: true, secrets: ['SENDGRID_API_KEY'] }, async (req, res) => {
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

// function2: count total recipes (for admin dashboard)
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

const BAD_WORDS = [
    'stupid', 'idiot', 'hate', 'ugly', 'dumb', 'fool', 'annoying', 'trash'
];
function extractWords(text) {
    return (text || '').toLowerCase().match(/\b[\w']+\b/g) || [];
}

// function3: moderate recipe reviews, flag inappropriate content
exports.moderateRecipeRating = onDocumentCreated("Recipes/{recipeId}/ratings/{ratingId}", async (event) => {
    const snap = event.data;
    if (!snap) return;

    try {
        const data = snap.data() || {};
        const reviewText = (data.review || "").toString();
        const BAD_WORDS = ["stupid", "idiot", "hate", "ugly", "dumb", "fool", "annoying", "trash"];

        const found = BAD_WORDS.filter((w) => reviewText.toLowerCase().includes(w));

        if (found.length > 0) {
            await snap.ref.update({
                flagged: true,
                flaggedWords: found,
                moderatedAt: admin.firestore.FieldValue.serverTimestamp(),
            });
            logger.warn(`Flagged review for recipe ${event.params.recipeId}: ${found.join(", ")}`);
        } else {
            await snap.ref.update({
                flagged: false,
                moderatedAt: admin.firestore.FieldValue.serverTimestamp(),
            });
            logger.info(`Clean review for recipe ${event.params.recipeId}`);
        }
    } catch (err) {
        logger.error("Moderation error:", err);
    }
});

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

setGlobalOptions({ maxInstances: 10 });

