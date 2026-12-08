import { createRouter, createWebHistory } from 'vue-router';
import Main from '../views/main.vue';
import EvaluatorAssignments from '../components/evaluatorass.vue';
import TeachersAssignments from '../components/teachers.vue';
import NotFound from '../views/notfound.vue';
import Report from '@/views/report.vue';

const routes = [
    {
        path: '/',
        component: Main
    },
    {
        path: '/evaluator',
        component: EvaluatorAssignments
    },
    {
        path: '/teachers',
        component: TeachersAssignments
    },
    {
        path: '/:catchAll(.*)',
        name: 'NotFound',
        component: NotFound
    },
    {
        path: '/report',
        component: Report
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;