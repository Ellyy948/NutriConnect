<template>
    <div class="container mt-4">
        <h3 class="mb-3">Manage Events</h3>
        <button class="btn btn-success mb-3" @click="showAddModal = true">Add Event</button>
        <table class="table table-bordered table-hover">
            <thead>
                <tr>
                    <th>Company</th>
                    <th>Country</th>
                    <th>Date/Time</th>
                    <th>Address</th>
                    <th>Latitude</th>
                    <th>Longitude</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="event in events" :key="event.id">
                    <td>{{ event.companyName }}</td>
                    <td>{{ event.country }}</td>
                    <td>{{ event.datetime }}</td>
                    <td>{{ event.streetAddress }}</td>
                    <td>{{ event.latitude }}</td>
                    <td>{{ event.longitude }}</td>
                    <td>
                        <button class="btn btn-sm btn-primary me-1" @click="editEvent(event)">Edit</button>
                        <button class="btn btn-sm btn-danger" @click="deleteEvent(event.id)">Delete</button>
                    </td>
                </tr>
            </tbody>
        </table>

        <!-- Add/Edit Modal -->
        <div v-if="showAddModal || showEditModal" class="modal-backdrop">
            <div class="modal-dialog">
                <div class="modal-content p-3">
                    <h5>{{ showEditModal ? 'Edit Event' : 'Add Event' }}</h5>
                    <form @submit.prevent="showEditModal ? updateEvent() : addEvent()">
                        <input v-model="form.companyName" class="form-control mb-2" placeholder="Company Name"
                            required />
                        <input v-model="form.country" class="form-control mb-2" placeholder="Country" required />
                        <input v-model="form.datetime" class="form-control mb-2" placeholder="Date/Time" required />
                        <input v-model="form.streetAddress" class="form-control mb-2" placeholder="Street Address"
                            required />
                        <input v-model="form.latitude" class="form-control mb-2" placeholder="Latitude" required />
                        <input v-model="form.longitude" class="form-control mb-2" placeholder="Longitude" required />
                        <div class="d-flex justify-content-end">
                            <button type="button" class="btn btn-secondary me-2" @click="closeModal">Cancel</button>
                            <button type="submit" class="btn btn-success">{{ showEditModal ? 'Update' : 'Add'
                                }}</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import eventsData from '@/assets/mock_data/event_info.json'

const events = ref([...eventsData])
const showAddModal = ref(false)
const showEditModal = ref(false)
const form = ref({
    id: '',
    companyName: '',
    country: '',
    datetime: '',
    latitude: '',
    longitude: '',
    streetAddress: ''
})

const closeModal = () => {
    showAddModal.value = false
    showEditModal.value = false
    form.value = {
        id: '',
        companyName: '',
        country: '',
        datetime: '',
        latitude: '',
        longitude: '',
        streetAddress: ''
    }
}

const addEvent = () => {
    const newEvent = { ...form.value, id: Date.now().toString() }
    events.value.push(newEvent)
    closeModal()
}

const editEvent = (event) => {
    form.value = { ...event }
    showEditModal.value = true
}

const updateEvent = () => {
    const idx = events.value.findIndex(e => e.id === form.value.id)
    if (idx !== -1) events.value[idx] = { ...form.value }
    closeModal()
}

const deleteEvent = (id) => {
    events.value = events.value.filter(e => e.id !== id)
}
</script>

<style scoped>
.modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1050;
}

.modal-dialog {
    background: #fff;
    border-radius: 8px;
    max-width: 400px;
    width: 100%;
}
</style>