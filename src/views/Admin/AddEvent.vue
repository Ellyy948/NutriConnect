<template>
    <div class="container mt-5">
        <div class="card shadow-sm">
            <div class="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                <h4 class="mb-0">{{ isEditing ? "Edit Event" : "Add New Event" }}</h4>
                <router-link to="/admin/events" class="btn btn-light btn-sm">Back to Events</router-link>
            </div>

            <div class="card-body">
                <form @submit.prevent="saveEvent">
                    <!-- Event Name -->
                    <div class="mb-3">
                        <label for="topic" class="form-label">Event Name</label>
                        <input type="text" id="topic" class="form-control" v-model="event.topic"
                            placeholder="Enter event name" required />
                    </div>

                    <!-- Date and Time -->
                    <div class="mb-3">
                        <label for="datetime" class="form-label">Date and Time</label>
                        <input type="datetime-local" id="datetime" class="form-control" v-model="event.datetime"
                            required />
                    </div>

                    <!-- duration -->
                    <div class="mb-3">
                        <label for="duration" class="form-label">Duration (hours)</label>
                        <input type="number" id="duration" class="form-control" v-model="event.duration"
                            placeholder="Enter event duration in hours" min="1" required />
                    </div>

                    <!-- Street Address -->
                    <div class="mb-3">
                        <label for="streetAddress" class="form-label">Street Address</label>
                        <input type="text" id="streetAddress" class="form-control" v-model="event.streetAddress"
                            placeholder="Enter street address" readonly />
                        <button type="button" class="btn btn-outline-primary mt-2" @click="goToMapSearch">
                            Search in Map
                        </button>
                    </div>

                    <!-- Description -->
                    <div class="mb-3">
                        <label for="description" class="form-label">Description</label>
                        <textarea id="description" class="form-control" v-model="event.shortDescription" rows="4"
                            placeholder="Enter a short event description" required></textarea>
                    </div>

                    <!-- Submit Button -->
                    <div class="text-end">
                        <button type="submit" class="btn btn-success">
                            {{ isEditing ? "Update Event" : "Add Event" }}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { db } from "@/firebase/init.js";
import { collection, addDoc, doc, updateDoc, getDoc } from "firebase/firestore";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const event = ref({
    topic: "",
    datetime: "",
    streetAddress: "",
    country: "Australia",
    shortDescription: "",
    latitude: "",
    longitude: "",
    suburb: "",
    postcode: "",
    capacity: "",
    duration: "",
});

const isEditing = ref(false);

// If editing or returning from Map
onMounted(async () => {
    // Load location data if exists
    const locationData = sessionStorage.getItem("selectedLocation");
    if (locationData) {
        const data = JSON.parse(locationData);
        event.value.streetAddress = data.place_name;
        event.value.latitude = data.lat;
        event.value.longitude = data.lng;
        event.value.country = data.country;
        event.value.postcode = data.postcode;
        event.value.suburb = data.suburb;
        sessionStorage.removeItem("selectedLocation");
    }

    // Editing existing event
    const eventId = route.query.id;
    if (eventId) {
        isEditing.value = true;
        const docRef = doc(db, "Events", eventId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            event.value = docSnap.data();
        } else {
            alert("Event not found.");
            router.push("/admin/events");
        }
    }
});

// Save or update event
const saveEvent = async () => {
    try {
        if (isEditing.value) {
            const eventId = route.query.id;
            const docRef = doc(db, "Events", eventId);
            await updateDoc(docRef, event.value);
            alert("✅ Event updated successfully!");
        } else {
            await addDoc(collection(db, "Events"), event.value);
            alert("🎉 Event added successfully!");
        }
        router.push("/admin/events");
    } catch (error) {
        console.error("Error saving event:", error);
        alert("❌ Failed to save event.");
    }
};

function goToMapSearch() {
    router.push({
        name: "MapSelect",
        query: {
            lat: event.value.latitude || "",
            lng: event.value.longitude || "",
        },
    });
}
</script>

<style scoped>
.card {
    border-radius: 10px;
}

.card-header {
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
}

.btn-success {
    min-width: 120px;
}

.container {
    max-width: 700px;
}
</style>
