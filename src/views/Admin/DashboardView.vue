<template>
    <div class="admin-dashboard">
        <AdminSidebar @navigate="currentView = $event" />

        <main class="content p-4">
            <component :is="currentView" />
        </main>
    </div>
</template>

<script setup>
import { ref, markRaw } from 'vue'
import AdminSidebar from '@/components/admin/AdminSideBar.vue'
import DashboardChartView from '@/views/Admin/DashboardChartView.vue'


const currentView = ref(markRaw(DashboardChartView)) // default page
</script>

<style scoped>
.admin-dashboard {
    display: flex;
    min-height: 100vh;
}

.content {
    flex: 1;
    background-color: #f9fafb;
}
</style>
