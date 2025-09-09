<script setup>
import navber from '@/components/navber.vue';
import { ref } from 'vue';

// ข้อมูลตัวอย่างสำหรับบริการ (สามารถเปลี่ยนเป็นข้อมูลจริงได้)
const services = ref([
  {
    id: 1,
    title: '',
    description: '',
    image: ''
  },
  {
    id: 2,
    title: '',
    description: '',
    image: ''
  },
  {
    id: 3,
    title: '',
    description: '',
    image: ''
  }
]);


</script>

<template>
  <navber />
  
  

  <!-- Services Section -->
  <section class="services-section py-5 bg-white">
    <div class="container">
      <div class="text-center mb-5">
        <h2 class="fw-bold"></h2>
        <p class="text-muted"></p>
      </div>
      
      <div class="row g-4">
        <div v-for="service in services" :key="service.id" class="col-md-4">
          <div class="card h-100 border-0 shadow-sm">
            <img :src="service.image" class="card-img-top" :alt="service.title">
            <div class="card-body">
              <h5 class="card-title">{{ service.title }}</h5>
              <p class="card-text">{{ service.description }}</p>
            </div>
            <div class="card-footer bg-transparent border-0">
              <a href="#" class="btn btn-outline-primary">ดูรายละเอียด</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>



  

  <!-- Footer (คงเดิม) -->
  <footer class="bg-dark text-white pt-5 pb-3">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-4">
          <h5 class="mb-3">ISO</h5>
          <p>ให้บริการที่ปรึกษาด้านระบบการจัดการมาตรฐาน ISO อย่างมืออาชีพ </p>
          <div class="social-icons mt-3">
            <a href="#" class="text-white me-3"><i class="bi bi-facebook"></i></a>
            <a href="#" class="text-white me-3"><i class="bi bi-linkedin"></i></a>
            <a href="#" class="text-white me-3"><i class="bi bi-youtube"></i></a>
          </div>
        </div>
        
        <div class="col-lg-3 col-md-4">
          <h5 class="mb-3">บริการของเรา</h5>
          <ul class="list-unstyled">
            <li class="mb-2"><RouterLink to="/services/iso-9001" class="text-white text-decoration-none">ที่ปรึกษา ISO </RouterLink></li>
            <li class="mb-2"><RouterLink to="/services/iso-14001" class="text-white text-decoration-none">ที่ปรึกษา ISO </RouterLink></li>
            <li class="mb-2"><RouterLink to="/services/iso-45001" class="text-white text-decoration-none">ที่ปรึกษา ISO </RouterLink></li>
          </ul>
        </div>
        <div class="col-lg-3 col-md-4">
          <h5 class="mb-3">ติดต่อเรา</h5>
          <ul class="list-unstyled">
            <li class="mb-2"><i class=""></i> บริษัท เจแอลอาร์ ควอลิตี้ จำกัด</li>
            <li class="mb-2"><i class=""></i> 139 ซอยสุขุมวิท 95/1 ถนนสุขุมวิท แขวงบางจาก เขตพระโขนง  กรุงเทพมหานคร 10260</li>
            <li class="mb-2"><i class=""></i> อาจารย์ลำพูน คำมูล (อ.อ๋อม) </li>
            <li class="mb-2"><i class="fa-solid fa-phone"></i> : 086-1451585  </li>
            <li class="mb-2"><i class="fa-solid fa-envelope"></i> : jlrquality@gmail.com </li>
          </ul>
        </div>
      </div>
      <hr class="my-4 bg-light">
      <div class="text-center">
        <p class="mb-0">&copy; 2023 ConsultISO. สงวนลิขสิทธิ์ทุกประการ</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.hero-section {
  padding: 80px 0;
}

.card {
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
}

.process-section .rounded-circle {
  font-size: 1.5rem;
}

.cta-section {
  padding: 60px 0;
}
</style>