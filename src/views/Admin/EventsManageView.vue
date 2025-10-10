<template>
    <div>
        <h2>Manage Events</h2>
        <Button label="Add Event" icon="pi pi-plus" class="p-button-success mb-3" @click="showAddDialog = true" />

        <DataTable :value="events" responsiveLayout="scroll">
            <Column field="id" header="ID"></Column>
            <Column field="title" header="Title"></Column>
            <Column field="date" header="Date"></Column>
            <Column header="Actions">
                <template #body="{ data }">
                    <Button icon="pi pi-pencil" class="p-button-sm me-2" @click="editEvent(data)" />
                    <Button icon="pi pi-trash" class="p-button-sm p-button-danger" @click="deleteEvent(data)" />
                </template>
            </Column>
        </DataTable>

        <Dialog v-model:visible="showAddDialog" header="Add/Edit Event">
            <div class="p-fluid">
                <div class="p-field">
                    <label>Title</label>
                    <InputText v-model="eventTitle" />
                </div>
                <div class="p-field">
                    <label>Date</label>
                    <InputText v-model="eventDate" />
                </div>
            </div>

            <template #footer>
                <Button label="Cancel" @click="showAddDialog = false" class="p-button-text" />
                <Button label="Save" @click="saveEvent" class="p-button-primary" />
            </template>
        </Dialog>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import Button from 'primevue/button'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'

const events = ref([{ id: 1, title: 'Nutrition Workshop', date: '2025-10-15' }])
const showAddDialog = ref(false)
const eventTitle = ref('')
const eventDate = ref('')
const editingEvent = ref(null)

const saveEvent = () => {
    if (editingEvent.value) {
        editingEvent.value.title = eventTitle.value
        editingEvent.value.date = eventDate.value
    } else {
        events.value.push({ id: Date.now(), title: eventTitle.value, date: eventDate.value })
    }
    resetDialog()
}

const editEvent = (event) => {
    editingEvent.value = event
    eventTitle.value = event.title
    eventDate.value = event.date
    showAddDialog.value = true
}

const deleteEvent = (event) => {
    events.value = events.value.filter(e => e.id !== event.id)
}

const resetDialog = () => {
    eventTitle.value = ''
    eventDate.value = ''
    editingEvent.value = null
    showAddDialog.value = false
}
</script>
