<template>
    <!-- <div class="dashboard-container d-flex">
        <Sidebar />
        <main class="flex-grow-1 p-3">
            <router-view /> 
        </main>
    </div> -->
    <nav class="sidebar bg-light p-3 border-end">
        <h4 class="text-center mb-4">Admin Panel</h4>
        <ul class="nav flex-column">
            <li><button class="btn w-100 text-start mb-2" @click="$emit('navigate', DashboardChartView)">📊
                    Dashboard</button></li>
            <li><button class="btn w-100 text-start mb-2" @click="$emit('navigate', UsersTableView)">👥 Users</button>
            </li>
            <li><button class="btn w-100 text-start mb-2" @click="$emit('navigate', EventsManagementView)">📅
                    Events</button></li>
            <li><button class="btn w-100 text-start" @click="$emit('navigate', ReportsView)">📄 Reports</button></li>
        </ul>
    </nav>
</template>

<script setup>
// import Sidebar from "@/components/admin/AdminSideBar.vue";
import DashboardChartView from '@/views/Admin/DashboardChartView.vue'
import UsersTableView from '@/views/Admin/UserTableView.vue'
import EventsManagementView from '@/views/Admin/EventsManageView.vue'
import ReportsView from '@/views/Admin/ReportView.vue'
</script>

<style scoped>
.dashboard-container {
    display: flex;
    height: 100vh;
}
</style>
