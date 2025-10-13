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
exports.createAppointment = onRequest((req, res) => {
    cors(req, res, async () => {
        try {
            const { userId, eventId, date, startTime, endTime } = req.body;

            if (!userId || !date || !startTime || !endTime) {
                return res.status(400).json({ error: "Missing required fields" });
            }

            const appointmentsRef = admin.firestore().collection("users/${userId}/appointments");

            // Check for conflict: same date and overlapping times
            const snapshot = await appointmentsRef
                .where("date", "==", date)
                .get();

            const conflict = snapshot.docs.some(doc => {
                const appt = doc.data();
                // simple time overlap check
                return (
                    (startTime < appt.endTime && endTime > appt.startTime)
                );
            });

            if (conflict) {
                return res.status(409).json({ error: "Time slot already booked" });
            }

            // No conflict → create appointment
            const newAppt = {
                userId,
                eventId: eventId || null,
                date,
                startTime,
                endTime,
                status: "confirmed",
                createdAt: admin.firestore.FieldValue.serverTimestamp(),
            };

            const docRef = await appointmentsRef.add(newAppt);
            res.status(201).json({ id: docRef.id, ...newAppt });
        } catch (error) {
            console.error("Error creating appointment:", error.message);
            res.status(500).json({ error: "Error creating appointment" });
        }
    });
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
