<template>
    <div>
        <h2>Reports</h2>
        <p>Export user data to CSV or PDF.</p>
        <Button label="Export CSV" icon="pi pi-file" class="p-button-sm p-button-success me-2"
            @click="exportToCSV(users)" />
        <Button label="Export PDF" icon="pi pi-file-pdf" class="p-button-sm p-button-danger"
            @click="exportToPDF(users)" />
    </div>
</template>

<script setup>
import Button from 'primevue/button'
import users_mock_data from '@/assets/mock_data/users_mock_data.json'
import { exportToCSV, exportToPDF } from '@/utils/exportData.js'

const users = users_mock_data
</script>
