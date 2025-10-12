import AdminDashboardView from "@/views/Admin/DashboardView.vue";

import DashboardChartView from '@/views/Admin/DashboardChartView.vue'
import UserTableView from '@/views/Admin/UserTableView.vue'
import EventsManageView from '@/views/Admin/EventsManageView.vue'
import ReportView from '@/views/Admin/ReportView.vue'
import AddEvent from "@/views/Admin/AddEvent.vue";
import MapSelectView from "@/views/Admin/MapSelectView.vue";

const adminRoutes = [
    {
        path: "/admin",
        component: AdminDashboardView,
        meta: { requiresAuth: true, roles: ['admin'] },
        children: [
            {
                path: "",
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
            {
                path: "events/addevents",
                name: "AddEvent",
                component: AddEvent
            },
            {
                path: "events/addevents/map-select",
                name: "MapSelect",
                component: MapSelectView
            }
        ],
    },
];


export default adminRoutes;
