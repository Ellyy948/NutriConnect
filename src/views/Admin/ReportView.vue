<template>
    <div class="flex justify-between items-center mb-4">
        <h1 class="text-2xl font-bold">Reports</h1>
    </div>

    <div class="mb-4">
        <h3>Users</h3>
        <h5 class="text-muted">Export all Users data.</h5>
        <button @click="exportUsersCSV" class="btn btn-primary me-2">Export Users CSV</button>
        <button @click="exportUsersPDF" class="btn btn-secondary">Export Users PDF</button>
    </div>

    <div class="mb-4">
        <h3>Events</h3>
        <h5 class="text-muted">Export all Events data.</h5>
        <button @click="exportEventsCSV" class="btn btn-primary me-2">Export Events CSV</button>
        <button @click="exportEventsPDF" class="btn btn-secondary">Export Events PDF</button>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { db } from '@/firebase/init.js'
import { collection, getDocs } from 'firebase/firestore'
import usersMock from '@/assets/mock_data/users_mock_data.json'
import eventsMock from '@/assets/mock_data/event_info.json'
import { exportToCSV, exportToPDF } from '@/utils/exportData.js'

const usersData = ref([])
const eventsData = ref([])

// users from Firestore + mock
const fetchUsers = async () => {
    const snapshot = await getDocs(collection(db, 'users'))
    const firestoreUsers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    usersData.value = [...usersMock, ...firestoreUsers]
}

// events from Firestore + mock
const fetchEvents = async () => {
    const snapshot = await getDocs(collection(db, 'Events'))
    const firestoreEvents = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    eventsData.value = [...eventsMock, ...firestoreEvents]
}

onMounted(() => {
    fetchUsers()
    fetchEvents()
})

const exportUsersCSV = () => exportToCSV(usersData.value, 'users_report.csv')
const exportUsersPDF = () => exportToPDF(usersData.value, 'users_report.pdf')

const exportEventsCSV = () => exportToCSV(eventsData.value, 'events_report.csv')
const exportEventsPDF = () => exportToPDF(eventsData.value, 'events_report.pdf')
</script>
