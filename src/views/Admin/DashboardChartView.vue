<template>
    <div class="dashboard">
        <!-- Breadcrumb -->
        <div class="mb-3">
            <h2 class="fw-bold">Dashboard Overview</h2>
            <p class="text-muted">Welcome back, Admin 👋</p>
        </div>

        <!-- Summary Cards -->
        <div class="row g-3 mb-4">
            <div class="col-md-3" v-for="card in summaryCards" :key="card.title">
                <div :class="['p-3 text-white rounded shadow-sm', card.bg]">
                    <h5>{{ card.title }}</h5>
                    <h3 class="fw-bold">{{ card.value }}</h3>
                    <small>{{ card.subtitle }}</small>
                </div>
            </div>
        </div>

        <!-- Calendar + Notifications + Recipe Chart -->
        <div class="row g-4 mb-4">
            <!-- Calendar -->
            <div class="col-md-8">
                <div class="card p-3 shadow-sm">
                    <h5 class="fw-bold mb-3">Upcoming Events Calendar</h5>
                    <FullCalendar :options="calendarOptions" />
                </div>
            </div>

            <!-- Right column: Notifications + Recipe Chart -->
            <div class="col-md-4 d-flex flex-column gap-3">
                <!-- Notifications -->
                <div class="card p-3 shadow-sm">
                    <h5 class="fw-bold mb-3">Recent Notifications</h5>
                    <ul class="list-group">
                        <li v-for="n in notifications" :key="n.id" class="list-group-item">
                            {{ n.message }}
                            <small class="text-muted d-block">{{ n.time }}</small>
                        </li>
                    </ul>
                </div>

                <!-- Recipe Trends Chart -->
                <div class="card p-3 shadow-sm">
                    <h5 class="fw-bold mb-3">Recipe Trends</h5>
                    <Chart type="line" :data="recipeTrendData" :options="recipeTrendOptions" />
                </div>
            </div>
        </div>

        <!-- Data Tables -->
        <div class="row g-4">
            <div class="col-md-6">
                <div class="card p-3 shadow-sm">
                    <h5 class="fw-bold mb-3">Recent Users</h5>
                    <DataTable :value="recentUsers" :rows="5" paginator responsiveLayout="scroll">
                        <Column field="firstName" header="First Name" />
                        <Column field="lastName" header="Last Name" />
                        <Column field="email" header="Email" />
                    </DataTable>
                </div>
            </div>

            <div class="col-md-6">
                <div class="card p-3 shadow-sm">
                    <h5 class="fw-bold mb-3">Recent Events</h5>
                    <DataTable :value="recentEvents" :rows="5" paginator responsiveLayout="scroll">
                        <Column field="topic" header="Event" />
                        <Column field="datetime" header="Date" />
                        <Column field="streetAddress" header="Location" />
                    </DataTable>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/firebase/init.js"
import Chart from "primevue/chart"

// PrimeVue Components
import DataTable from "primevue/datatable"
import Column from "primevue/column"
import FullCalendar from "@fullcalendar/vue3"
import dayGridPlugin from "@fullcalendar/daygrid"
import timeGridPlugin from "@fullcalendar/timegrid"
import interactionPlugin from "@fullcalendar/interaction"

import axios from 'axios'

const recentUsers = ref([])
const recentEvents = ref([])
const notifications = ref([])
const summaryCards = ref([
    { title: "Total Users", value: 0, subtitle: "Active users", bg: "bg-primary" },
    { title: "Total Events", value: 0, subtitle: "Upcoming or past", bg: "bg-success" },
    { title: "New Registrations", value: 0, subtitle: "Last 7 days", bg: "bg-warning" },
    { title: "Total Recipes", value: 0, subtitle: "Available recipes", bg: "bg-danger" },
])

const calendarOptions = ref({
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    initialView: "dayGridMonth",
    height: 500,
    headerToolbar: {
        left: "prev,next today",
        center: "title",
        right: "dayGridMonth,timeGridWeek,timeGridDay",
    },
    events: [],
    eventColor: "#42A5F5",
    editable: false,
    selectable: true,
})

async function fetchRecipeCount() {
    try {
        const response = await axios.get(
            "https://us-central1-yushu-nutriconnect-c4209.cloudfunctions.net/countrecipes"
        )
        summaryCards.value[3].value = response.data.count
    } catch (err) {
        console.error("Error fetching recipe count:", err)
        summaryCards.value[3].value = 0
    }
}

const recipeTrendData = ref({
    labels: [],
    datasets: [
        {
            label: "Recipes Added",
            data: [],
            fill: false,
            borderColor: "#42A5F5",
            tension: 0.4,
        },
    ],
})


const recipeTrendOptions = ref({
    responsive: true,
    plugins: {
        legend: { position: "top" },
        tooltip: { enabled: true },
    },
    scales: {
        x: {
            title: { display: true, text: "Day" }, // change from "Month" to "Day"
        },
        y: {
            beginAtZero: true,
            title: { display: true, text: "Number of Recipes" },
        },
    },
})

async function fetchRecipeTrendFromFirestore() {
    try {
        const recipesSnap = await getDocs(collection(db, "Recipes"))
        const recipes = recipesSnap.docs.map((d) => d.data())

        const counts = {}
        const today = new Date()
        const daysToShow = 7 // Last 7 days

        // Initialize counts for last 7 days with 0
        for (let i = daysToShow - 1; i >= 0; i--) {
            const d = new Date(today)
            d.setDate(today.getDate() - i)
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
            counts[key] = 0
        }

        // Count recipes per day
        recipes.forEach((r) => {
            if (!r.createdAt) return
            const date = r.createdAt.toDate()
            const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
            if (key in counts) counts[key] += 1
        })

        // Update chart data
        const sortedKeys = Object.keys(counts).sort()
        recipeTrendData.value.labels = sortedKeys
        recipeTrendData.value.datasets[0].data = sortedKeys.map((k) => counts[k])
    } catch (err) {
        console.error("Error fetching recipe trend from Firestore:", err)
    }
}

onMounted(async () => {
    try {
        // Fetch users
        const usersSnap = await getDocs(collection(db, "users"))
        const users = usersSnap.docs.map((d) => d.data())
        recentUsers.value = users.slice(-5).reverse()
        summaryCards.value[0].value = users.length
        summaryCards.value[2].value = users.filter((u) => u.createdAt)?.length || 0

        // Fetch events
        const eventsSnap = await getDocs(collection(db, "Events"))
        const events = eventsSnap.docs.map((d) => d.data())
        recentEvents.value = events.slice(-5).reverse()
        summaryCards.value[1].value = events.length
        summaryCards.value[3].value = new Set(events.map((e) => e.streetAddress)).size

        // Convert events to FullCalendar format
        const calendarEvents = events.map((e) => ({
            title: e.topic,
            start: e.datetime,
            extendedProps: {
                location: e.streetAddress,
                description: e.shortDescription,
            },
        }))
        calendarOptions.value.events = calendarEvents

        // Notifications
        notifications.value = [
            ...users.slice(-2).map((u) => ({
                id: u.email,
                message: `New user registered: ${u.firstName} ${u.lastName}`,
                time: "Recently",
            })),
            ...events.slice(-2).map((e) => ({
                id: e.topic,
                message: `New event added: ${e.topic}`,
                time: "Recently",
            })),
        ]
        // Fetch recipe count from Cloud Function
        await fetchRecipeCount()
        // Fetch recipe trend data from Firestore
        await fetchRecipeTrendFromFirestore()
    } catch (err) {
        console.error("Error loading dashboard data:", err)
    }
})
</script>

<style scoped>
.dashboard {
    padding: 1rem;
}

.card {
    background: #fff;
    border-radius: 12px;
}

.list-group-item {
    font-size: 0.9rem;
}
</style>
