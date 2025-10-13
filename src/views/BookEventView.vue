<template>
    <div class="container mt-5">
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h2 class="text-center flex-grow-1 mb-0">Book Event</h2>
            <button class="btn btn-outline-secondary ms-3" @click="goBack">
                Back to Events
            </button>
        </div>
        <!-- <h2 class="mb-4 text-center">Book Event</h2> -->

        <div v-if="event">
            <p><strong>Topic:</strong> {{ event.topic }}</p>
            <p><strong>Date:</strong> {{ event.datetime }}</p>
            <p><strong>Location:</strong> {{ event.streetAddress }}, {{ event.country }}</p>

            <button class="btn btn-primary" :disabled="isBooking || hasBooked" @click="bookEvent">
                <span v-if="hasBooked">Already Booked</span>
                <span v-else>Confirm Booking</span>
            </button>

            <div v-if="bookingMsg" class="alert mt-3" :class="{ 'alert-success': success, 'alert-danger': !success }">
                {{ bookingMsg }}
            </div>
        </div>
        <div v-else>
            Loading event...
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { db } from '@/firebase/init.js'
import { doc, getDoc, addDoc, collection, getDocs, updateDoc } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { increment } from 'firebase/firestore'

const route = useRoute()
const router = useRouter()
const event = ref(null)
const bookingMsg = ref('')
const success = ref(false)
const isBooking = ref(false)
const hasBooked = ref(false)
let userId = null

onMounted(async () => {
    const auth = getAuth()
    const user = auth.currentUser
    if (!user) {
        alert('Please log in first to book events.')
        router.push('/login')
        return
    }

    userId = user.uid
    const eventId = route.params.id
    const eventRef = doc(db, 'Events', eventId)
    const eventSnap = await getDoc(eventRef)

    if (eventSnap.exists()) {
        event.value = eventSnap.data()
        event.value.id = eventSnap.id

        // Check if user already booked this event
        const appointmentsRef = collection(db, `users/${userId}/appointments`)
        const snapshot = await getDocs(appointmentsRef)
        hasBooked.value = snapshot.docs.some(doc => doc.data().eventId === event.value.id)
    } else {
        bookingMsg.value = 'Event not found.'
    }
})

const bookEvent = async () => {
    if (!event.value || hasBooked.value) return
    isBooking.value = true

    try {
        // 1. Check time conflicts
        const appointmentsRef = collection(db, `users/${userId}/appointments`)
        const snapshot = await getDocs(appointmentsRef)

        const newStartMs = new Date(event.value.datetime).getTime()
        const newDurationMin = Number(event.value.duration) || 0
        const newEndMs = newStartMs + newDurationMin * 60000

        const hasConflict = snapshot.docs.some(docSnap => {
            const appt = docSnap.data()
            const apptStartMs = new Date(appt.datetime).getTime()
            const apptDurationMin = Number(appt.duration) || 0
            const apptEndMs = apptStartMs + apptDurationMin * 60000
            // overlap check:
            return (newStartMs < apptEndMs && newEndMs > apptStartMs)
        })
        if (hasConflict) {
            bookingMsg.value = 'Booking failed: You have a conflicting appointment.'
            success.value = false
            isBooking.value = false
            return
        }

        // 2. Add appointment
        const endDatetime = new Date(newEndMs).toISOString()
        await addDoc(appointmentsRef, {
            eventId: event.value.id,
            topic: event.value.topic,
            datetime: new Date(event.value.datetime).toISOString(),
            startDatetime: new Date(event.value.datetime).toISOString(),
            endDatetime,
            duration: newDurationMin, // minutes
            location: `${event.value.streetAddress}, ${event.value.country}`,
            createdAt: new Date()
        })

        // 3. Increment booked count
        const eventRef = doc(db, 'Events', event.value.id)
        await updateDoc(eventRef, { bookedCount: increment(1) })

        // Update local UI
        event.value.bookedCount = (Number(event.value.bookedCount) || 0) + 1
        bookingMsg.value = 'Booking successful! 🎉'
        success.value = true
        isBooking.value = false
        hasBooked.value = true
    } catch (err) {
        console.error(err)
        bookingMsg.value = 'Booking failed. Please try again.'
        success.value = false
        isBooking.value = false
    }
}

const goBack = () => {
    router.push('/events')
}
</script>
