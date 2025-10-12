<template>
    <div class="p-6">
        <div class="flex justify-between items-center mb-4">
            <h1 class="text-2xl font-bold">Manage Events</h1>
            <router-link to="/admin/events/addevents" class="add-event-btn">
                Add Event
            </router-link>
        </div>

        <!-- Global Search -->
        <div class="flex justify-end mb-3">
            <InputText v-model="filters['global'].value" placeholder="Keyword Search" class="p-inputtext-sm" />
        </div>

        <!-- Events DataTable -->
        <DataTable v-model:filters="filters" :value="events" paginator :rows="10" filterDisplay="row" dataKey="id"
            :globalFilterFields="['topic', 'datetime', 'streetAddress', 'shortDescription']"
            class="p-datatable-gridlines" responsiveLayout="scroll">
            <!-- Columns -->
            <Column field="topic" header="Event Name" sortable filter filterField="topic">
                <template #body="{ data }">{{ data.topic }}</template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" @input="filterCallback()"
                        placeholder="Search by Event Name" />
                </template>
            </Column>

            <Column field="datetime" header="Date" sortable filter filterField="datetime">
                <template #body="{ data }">{{ data.datetime }}</template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" @input="filterCallback()" placeholder="Search by Date" />
                </template>
            </Column>

            <Column field="streetAddress" header="Street Address" sortable filter filterField="streetAddress">
                <template #body="{ data }">{{ data.streetAddress }}</template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" @input="filterCallback()" placeholder="Search by Address" />
                </template>
            </Column>

            <Column field="shortDescription" header="Description" sortable filter filterField="shortDescription">
                <template #body="{ data }">{{ data.shortDescription }}</template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" @input="filterCallback()"
                        placeholder="Search by Description" />
                </template>
            </Column>

            <!-- Actions Column -->
            <Column header="Actions" style="min-width: 10rem">
                <template #body="{ data }">
                    <Button icon="pi pi-pencil" class="p-button-sm p-mr-2" @click="editEvent(data)" />
                    <Button icon="pi pi-trash" class="p-button-sm p-button-danger" @click="deleteEvent(data.id)" />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore'
import { db } from '@/firebase/init.js'
import { useRouter } from 'vue-router'
import mockEvents from '@/assets/mock_data/event_info.json'

import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'

const events = ref([])
const router = useRouter()

const filters = ref({
    global: { value: null, matchMode: 'contains' },
    topic: { value: null, matchMode: 'contains' },
    datetime: { value: null, matchMode: 'contains' },
    streetAddress: { value: null, matchMode: 'contains' },
    shortDescription: { value: null, matchMode: 'contains' },
})

// Fetch events from Firestore and combine with mock data
const fetchEvents = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, 'Events'))
        const firestoreEvents = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        events.value = [...mockEvents, ...firestoreEvents]
    } catch (err) {
        console.error('Error fetching events:', err)
    }
}

// Delete event
const deleteEvent = async (id) => {
    if (confirm('Are you sure you want to delete this event?')) {
        try {
            await deleteDoc(doc(db, 'Events', id))
            events.value = events.value.filter(e => e.id !== id)
        } catch (err) {
            console.error('Error deleting event:', err)
        }
    }
}

// Edit event
const editEvent = (event) => {
    router.push({ name: 'AddEvent', query: { id: event.id } })
}

onMounted(fetchEvents)
</script>

<style scoped>
.add-event-btn {
    display: inline-block;
    background-color: #1645a3;
    color: white;
    padding: 8px 16px;
    border-radius: 8px;
    text-decoration: none;
    transition: background-color 0.3s ease;
}

.add-event-btn:hover {
    background-color: #15803d;
}

.p-datatable-gridlines {
    border: 1px solid #ccc;
}
</style>
