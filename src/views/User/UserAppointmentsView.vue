<template>
    <div class="container mt-5">
        <h2 class="mb-4 text-center">My Bookings</h2>

        <FullCalendar :options="calendarOptions" ref="calendarRef" />

        <!-- Cancel Modal -->
        <div v-if="selectedEvent" class="modal fade show" style="display:block; background: rgba(0,0,0,0.5);">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content p-3">
                    <h5 class="modal-title">{{ selectedEvent.title }}</h5>
                    <p><strong>Date:</strong> {{ selectedEvent.startStr }}</p>
                    <p><strong>Location:</strong> {{ selectedEvent.extendedProps.location }}</p>
                    <p class="text-danger" v-if="selectedEvent.extendedProps.conflict">
                        ⚠️ This event conflicts with another booking!
                    </p>
                    <div class="d-flex justify-content-end gap-2">
                        <button class="btn btn-secondary" @click="closeModal">Close</button>
                        <button class="btn btn-danger" @click="cancelBooking(selectedEvent.id)">Cancel Booking</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Alert -->
        <div v-if="alertMsg" class="alert mt-3" :class="{ 'alert-success': success, 'alert-danger': !success }">
            {{ alertMsg }}
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import { db } from '@/firebase/init.js'
import { getAuth } from 'firebase/auth'
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore'

const events = ref([])
const selectedEvent = ref(null)
const alertMsg = ref('')
const success = ref(false)
const calendarRef = ref(null)

const auth = getAuth()
let userId = null

// 🔹 Fetch appointments and detect conflicts
const fetchBookings = async () => {
    const user = auth.currentUser
    if (!user) return

    userId = user.uid
    const appointmentsRef = collection(db, `users/${userId}/appointments`)
    const snapshot = await getDocs(appointmentsRef)

    const fetchedEvents = snapshot.docs.map(docSnap => ({
        id: docSnap.id,
        title: docSnap.data().topic,
        start: docSnap.data().datetime,
        extendedProps: {
            location: docSnap.data().location,
        },
    }))

    // ✅ Detect conflicts
    for (let i = 0; i < fetchedEvents.length; i++) {
        for (let j = i + 1; j < fetchedEvents.length; j++) {
            if (fetchedEvents[i].start === fetchedEvents[j].start) {
                fetchedEvents[i].extendedProps.conflict = true
                fetchedEvents[j].extendedProps.conflict = true
            }
        }
    }

    events.value = fetchedEvents
    updateCalendar()
}

const updateCalendar = () => {
    if (calendarRef.value) {
        const calendarApi = calendarRef.value.getApi()
        calendarApi.removeAllEvents()
        events.value.forEach(ev => calendarApi.addEvent(ev))
    }
}

// 🔹 Handle click on calendar event
const handleEventClick = (info) => {
    selectedEvent.value = {
        id: info.event.id,
        title: info.event.title,
        startStr: info.event.startStr,
        extendedProps: info.event.extendedProps,
    }
}

const closeModal = () => {
    selectedEvent.value = null
}

// 🔹 Cancel a booking
const cancelBooking = async (eventId) => {
    try {
        await deleteDoc(doc(db, `users/${userId}/appointments/${eventId}`))
        alertMsg.value = 'Booking cancelled successfully.'
        success.value = true
        selectedEvent.value = null
        await fetchBookings() // refresh calendar
    } catch (err) {
        console.error(err)
        alertMsg.value = 'Failed to cancel booking.'
        success.value = false
    }
}

// 🔹 FullCalendar options
const calendarOptions = ref({
    plugins: [dayGridPlugin, interactionPlugin],
    initialView: 'dayGridMonth',
    selectable: false,
    eventClick: handleEventClick,
    events: events.value,
    eventClassNames: (arg) => {
        return arg.event.extendedProps.conflict ? ['bg-danger', 'text-white'] : ['bg-primary', 'text-white']
    },
})

onMounted(async () => {
    const user = auth.currentUser
    if (!user) {
        alert('Please log in first.')
        return
    }
    await fetchBookings()
})
</script>

<style scoped>
.modal {
    z-index: 1050;
}
</style>
