<script setup>
import navber from '@/components/navber.vue';
import { onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';

// ข้อมูลบริการ (ตัวอย่าง)
const services = ref([
  {
    id: 'project1',
    title: 'บริการตรวจสอบคุณภาพระดับสากล',
    description: 'ให้บริการตรวจสอบคุณภาพด้วยมาตรฐานสากล โดยทีมงานผู้เชี่ยวชาญที่มีประสบการณ์ยาวนาน',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    fullDescription: `
      <p>บริการตรวจสอบคุณภาพระดับสากลของเราให้ความสำคัญกับมาตรฐานและการปฏิบัติตามข้อกำหนดอย่างเคร่งครัด</p>
      <h4>รายละเอียดบริการ</h4>
      <ul>
        <li>การตรวจสอบคุณภาพตามมาตรฐาน ISO</li>
        <li>การประเมินระบบการจัดการ</li>
        <li>การให้คำปรึกษาเพื่อปรับปรุงกระบวนการ</li>
        <li>การฝึกอบรมพนักงาน</li>
      </ul>
      <p>เรามุ่งมั่นที่จะช่วยให้องค์กรของคุณบรรลุเป้าหมายด้านคุณภาพและเพิ่มขีดความสามารถในการแข่งขัน</p>
    `
  },
  {
    id: 'project2',
    title: 'บริการฝึกอบรมมาตรฐานสากล',
    description: 'จัดฝึกอบรมมาตรฐานสากลโดยผู้เชี่ยวชาญที่มีใบรับรอง',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    fullDescription: `
      <p>บริการฝึกอบรมมาตรฐานสากลของเราออกแบบมาเพื่อพัฒนาศักยภาพของบุคลากรในองค์กรของคุณ</p>
      <h4>หลักสูตรที่เปิดอบรม</h4>
      <ul>
        <li>ISO 9001:2015 - ระบบการจัดการคุณภาพ</li>
        <li>ISO 14001:2015 - ระบบการจัดการสิ่งแวดล้อม</li>
        <li>ISO 45001:2018 - ระบบการจัดการความปลอดภัยและอาชีวอนามัย</li>
        <li>การอบรมผู้ตรวจสอบภายใน</li>
      </ul>
    `
  },
  {
    id: 'project3',
    title: 'บริการให้คำปรึกษาระบบจัดการ',
    description: 'ให้คำปรึกษาการจัดตั้งระบบจัดการคุณภาพอย่างครบวงจร',
    image: 'https://images.unsplash.com/photo-1590402494610-2c7a0d599afd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    fullDescription: `
      <p>บริการให้คำปรึกษาระบบจัดการของเราช่วยให้องค์กรของคุณสามารถดำเนินการตามมาตรฐานสากลได้อย่างมีประสิทธิภาพ</p>
      <h4>ขั้นตอนการให้บริการ</h4>
      <ol>
        <li>การวิเคราะห์สถานะปัจจุบันขององค์กร</li>
        <li>การวางแผนและออกแบบระบบ</li>
        <li>การดำเนินการตามแผน</li>
        <li>การตรวจสอบและติดตามผล</li>
        <li>การรับรองมาตรฐาน</li>
      </ol>
    `
  }
]);

const route = useRoute();
const activeService = ref(null);
const showServiceDetail = ref(false);

// ฟังก์ชันเปิดรายละเอียดบริการ
const openServiceDetail = (serviceId) => {
  const service = services.value.find(s => s.id === serviceId);
  if (service) {
    activeService.value = service;
    showServiceDetail.value = true;
    // อัพเดท URL โดยไม่ทำให้หน้า reload
    window.history.pushState(null, null, `#${serviceId}`);
    // เลื่อนไปด้านบน
    window.scrollTo(0, 0);
  }
};

// ฟังก์ชันปิดรายละเอียดบริการ
const closeServiceDetail = () => {
  showServiceDetail.value = false;
  activeService.value = null;
  // คืนค่า URL กลับสู่สถานะปกติ
  window.history.pushState(null, null, ' ');
};

// ตรวจสอบ hash เมื่อโหลดหน้า
onMounted(() => {
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const service = services.value.find(s => s.id === hash);
    if (service) {
      openServiceDetail(service.id);
    }
  }
});

// ตรวจจับการเปลี่ยนแปลงของ route hash
watch(() => route.hash, (newHash) => {
  const hash = newHash ? newHash.replace('#', '') : '';
  if (hash) {
    const service = services.value.find(s => s.id === hash);
    if (service) {
      openServiceDetail(service.id);
    }
  } else if (showServiceDetail.value) {
    closeServiceDetail();
  }
});
</script>

<template>
  <navber />
  
  <!-- Services Section -->
  <section class="services-section py-5 bg-white">
    <div class="container">
      
      
      <div class="row g-4">
        <div v-for="service in services" :key="service.id" class="col-md-4">
          <div class="card h-100 border-0 shadow-sm">
            <img :src="service.image" class="card-img-top" :alt="service.title" style="height: 200px; object-fit: cover;">
            <div class="card-body">
              <h5 class="card-title">{{ service.title }}</h5>
              <p class="card-text">{{ service.description }}</p>
            </div>
            <div class="card-footer bg-transparent border-0">
              <a href="javascript:void(0)" @click="openServiceDetail(service.id)" class="btn btn-outline-primary">ดูรายละเอียด</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Service Detail Modal -->
  <div v-if="showServiceDetail" class="service-detail-overlay">
    <div class="service-detail-container">
      <div class="service-detail-content">
        <button class="back-button" @click="closeServiceDetail">
          <i class="fas fa-arrow-left"></i> กลับไปหน้ารายการบริการ
        </button>
        
        <div v-if="activeService" class="service-detail">
          <div class="service-header text-center mb-5">
            <h2 class="fw-bold">{{ activeService.title }}</h2>
          </div>
          
          <div class="service-content">
            <div class="service-image mb-4">
              <img :src="activeService.image" :alt="activeService.title" class="img-fluid rounded">
            </div>
            
            <div class="service-full-description" v-html="activeService.fullDescription"></div>
            
            <div class="contact-section mt-5 p-4 bg-light rounded">
              <h4 class="mb-3">สนใจบริการหรือต้องการข้อมูลเพิ่มเติม</h4>
              <p>ติดต่อเราได้ที่ <strong>086-1451585</strong> หรืออีเมล <strong>jlrquality@gmail.com</strong></p>
              <a href="tel:0861451585" class="btn btn-primary mt-2">ติดต่อเลย</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Footer -->
  <footer class="site-footer bg-dark text-white pt-5 pb-3">
  <div class="container">
    <div class="row g-4">
      <div class="col-lg-4">
        <h5 class="mb-3 text-white">บริษัท เจแอลอาร์ ควอลิตี้จำกัด</h5>
        <p><RouterLink class="navbar-brand fw-bold" to="/">
        <img src="/src/assets/logo1.jpg" alt="Company Logo" height="150">
      </RouterLink></p>
        
      </div>

      <div class="col-lg-3 col-md-4">
        <h5 class="mb-3 text-white">บริการของเรา</h5>
        <ul class="list-unstyled">
          <li class="mb-2">
            <RouterLink to="/services/iso-9001" class="text-white text-decoration-none">
              ที่ปรึกษาระบบคุณภาพมาตรฐานต่างๆ
            </RouterLink>
          </li>
          <li class="mb-2">
            <RouterLink to="/services/iso-14001" class="text-white text-decoration-none">
              ขออนุญาตสถานที่ผลิตอาหาร, เสริมอาหาร, เครื่องสำอาง และยาสมุนไพร
            </RouterLink>
          </li>
          <li class="mb-2">
            <RouterLink to="/services/iso-45001" class="text-white text-decoration-none">
              วิทยากรฝึกอบรม (Inhouse Training)
            </RouterLink>
          </li>
        </ul>
      </div>
      
      <div class="col-lg-3 col-md-4">
        <h5 class="mb-3 text-white">ติดต่อเรา</h5>
        <ul class="list-unstyled">
          <li class="mb-2"><i class="fas fa-building me-2"></i> บริษัท เจแอลอาร์ ควอลิตี้ จำกัด</li>
          <li class="mb-2"><i class="fas fa-map-marker-alt me-2"></i> 139 ซอยสุขุมวิท 95/1 ถนนสุขุมวิท แขวงบางจาก เขตพระโขนง กรุงเทพมหานคร 10260</li>
          <li class="mb-2"><i class="fas fa-user me-2"></i> อาจารย์ลำพูน คำมูล (อ.อ๋อม)</li>
          <li class="mb-2"><i class="fas fa-phone me-2"></i> 086-1451585</li>
          <li class="mb-2"><i class="fas fa-envelope me-2"></i> jlrquality@gmail.com</li>
        </ul>
      </div>
    </div>
    
    <hr class="my-4 bg-light">
    
    <div class="text-center">
      <p class="mb-0">&copy; สงวนลิขสิทธิ์ทุกประการ</p>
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

/* Service Detail Overlay */
.service-detail-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.service-detail-container {
  background: white;
  border-radius: 10px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  color: #333;
}

.service-detail-content {
  padding: 30px;
  position: relative;
}

.back-button {
  background: #0056b3;
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 5px;
  margin-bottom: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
}

.back-button:hover {
  background: #003d82;
}

.service-header {
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 20px;
}

.service-image img {
  width: 100%;
  height: 300px;
  object-fit: cover;
}

.contact-section {
  border-left: 4px solid #0056b3;
}
</style>