import aboutUs from '@/components/about us.vue'; // เพิ่มบรรทัดนี้
import Articles from '@/components/ARTICLES & KNOWLEDGE/articles.vue';
import Foodlaw from '@/components/ARTICLES & KNOWLEDGE/foodlaw.vue';
import Law from '@/components/ARTICLES & KNOWLEDGE/law.vue';
import Legislation from '@/components/ARTICLES & KNOWLEDGE/legislation.vue';
import Contact from '@/components/contact.vue';
import Consultingour from '@/components/our reference/consultingour.vue';
import Reference from '@/components/our reference/reference.vue';
import Trainingour from '@/components/our reference/trainingour.vue';
import Consulting from '@/components/our services/consulting.vue';
import FoodSafety from '@/components/our services/Food Safety.vue';
import International from '@/components/our services/International.vue';
import Training from '@/components/our services/training.vue';
import { createRouter, createWebHistory } from 'vue-router';
import foodtraining from '../components/our services/foodtraining.vue'; // เพิ่มบรรทัดนี้สำหรับหน้า foodtraining
import isotraining from '../components/our services/isotraining.vue'; // เพิ่มบรรทัดนี้สำหรับหน้า isotraining
import services from '../components/our services/services.vue'; // แก้จาก services.vue เป็น our services/services.vue
import HomeView from '../views/HomeView.vue';
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    
    {
      path: '/about',
      name: 'about',
      component: aboutUs, // แก้จาก about เป็น aboutUs
    },
    {
      path: '/services',
      name: 'services',
      component: services,
    },
    {
      path: '/consulting',
      name: 'consulting',
      component: Consulting, // ใช้ dynamic import
    },
    {
      path: '/food-safety',
      name: 'food-safety',
      component: FoodSafety,
    },
    {
      path: '/international',
      name: 'international',
      component: International, // ใช้ dynamic import สำหรับหน้าไม่พบ  
    },
    {
      path: '/training',
      name: 'training',
      component: Training, // ใช้ dynamic import สำหรับหน้าไม่พบ
    },
    {
      path: '/isotraining',
      name: 'isotraining',
      component: isotraining, 
    },
    {
      path: '/foodtraining',
      name: 'foodtraining',
      component: foodtraining, // ใช้ dynamic import สำหรับหน้าไม่พบ
    },
    
    {
      path: '/articles',
      name: 'articles',
      component: Articles, // ใช้ dynamic import สำหรับหน้า articles
    },
    {
      path: '/foodlaw',
      name: 'foodlaw',
      component: Foodlaw, // ใช้ dynamic import สำหรับหน้า articles
    },
    {
      path: '/law',
      name: 'law',
      component: Law, // ใช้ dynamic import สำหรับหน้า articles
    },
    {
      path: '/legislation',
      name: 'legislation',
      component: Legislation, // ใช้ dynamic import สำหรับหน้า articles
    },
    
    {
      path: '/reference',
      name: 'reference',
      component: Reference, // ใช้ dynamic import สำหรับหน้า about us
    },
    {
      path: '/consultingour',
      name: 'consultingour',
      component: Consultingour, // ใช้ dynamic import สำหรับหน้า about us
    },
    {
      path: '/trainingour',
      name: 'trainingour',
      component: Trainingour, // ใช้ dynamic import สำหรับหน้า about us
    },
    
    {
      path: '/contact',
      name: 'contact',
      component: Contact, // ใช้ dynamic import สำหรับหน้า contact
    },
    
  ],
})

export default router