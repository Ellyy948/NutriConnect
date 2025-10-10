import { createRouter, createWebHashHistory } from "vue-router";

import AdminDashboardView from "@/views/Admin/DashboardView.vue";

import DashboardChartView from '@/views/Admin/DashboardChartView.vue'
import UserTableView from '@/views/Admin/UserTableView.vue'
import EventsManageView from '@/views/Admin/EventsManageView.vue'
import ReportView from '@/views/Admin/ReportView.vue'

const adminRoutes = [
    {
        path: "/admin",
        component: AdminDashboardView,
        children: [
            {
                path: "dashboard",
                name: "DashboardChart",
                component: DashboardChartView,
            },
            {
                path: "users",
                name: "DashboardUsers",
                component: UserTableView,
            },
            {
                path: "events",
                name: "DashboardEvents",
                component: EventsManageView,
            },
            {
                path: "reports",
                name: "DashboardReports",
                component: ReportView,
            },
        ],
    },
];


export default adminRoutes;
