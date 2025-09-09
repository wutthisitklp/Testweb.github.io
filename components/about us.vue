<script setup>
import navber from './navber.vue';


</script>

<template>
    <navber />

    

    <!-- Company Overview -->
    <section class="company-overview py-5">
        <div class="container">
            <div class="row align-items-center">
                <div class="col-lg-6 order-lg-2">
                    <div class="company-image">
                        <img src="/src/assets/1.jpg" alt="ภาพรวมบริษัท" class="img-fluid rounded shadow">
                    </div>
                </div>
                <div class="col-lg-6 order-lg-1">
                    <h2 class="fw-bold mb-4">บริษัท เจแอลอาร์ ควอลิตี้ จำกัด</h2>
                    <p class="mb-4">เราเป็นมืออาชีพทางด้านที่ปรึกษาระบบคุณภาพมาตรฐานต่างๆ โดยที่ปรึกษาที่มีประสบการณ์ในสายงานตรงมากกว่า 25 ปี และผ่านการเป็นที่ปรึกษาให้กับผู้ประกอบการที่ได้รับการรับรองมาแล้วมากกว่า 200 บริษัท</p>
                    <p>ในปัจจุบันบริษัทเรายังคงมุ่งมั่นที่จะช่วยเหลือผู้ประกอบการที่ต้องขอการรับรองระบบคุณภาพมาตรฐานต่างๆ เพื่อให้ได้รับการรับรอง และบุคลากรได้มีความรู้ ความเข้าใจในมาตรฐานต่างๆ เพื่อช่วยยกระดับองค์กรให้ได้มาตรฐาน และคุณภาพสากล</p>
                </div>
            </div>
        </div>
    </section>

    

    

    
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
.about-hero {
    padding: 100px 0;
    background: linear-gradient(135deg, rgba(13, 110, 253, 0.05) 0%, rgba(255, 255, 255, 1) 100%);
}

.about-hero-image {
    position: relative;
}

.about-hero-image::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background: var(--bs-primary);
    border-radius: 10px;
    top: 15px;
    left: 15px;
    z-index: -1;
    opacity: 0.1;
}

.company-overview {
    padding: 80px 0;
}

.company-image {
    position: relative;
}

.company-image::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background: var(--bs-primary);
    border-radius: 10px;
    top: 15px;
    left: 15px;
    z-index: -1;
    opacity: 0.1;
}

.underline {
    width: 80px;
    height: 3px;
    background-color: var(--bs-primary);
    margin-top: 1rem;
}

.expertise-section {
    padding: 80px 0;
}

.expertise-card {
    padding: 2.5rem 1.5rem;
    border-radius: 10px;
    background-color: white;
    box-shadow: 0 5px 25px rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
}

.expertise-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.expertise-icon {
    width: 80px;
    height: 80px;
    background-color: rgba(13, 110, 253, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
}

.expertise-icon i {
    font-size: 2rem;
    color: var(--bs-primary);
}

.expertise-card h3 {
    color: var(--bs-primary);
    margin-bottom: 1rem;
    font-weight: 600;
}

.expertise-card p {
    color: #666;
    line-height: 1.6;
}

.about-history {
    padding: 80px 0;
}

.timeline {
    position: relative;
    max-width: 1200px;
    margin: 0 auto;
}

.timeline::after {
    content: '';
    position: absolute;
    width: 6px;
    background-color: var(--bs-primary);
    top: 0;
    bottom: 0;
    left: 50%;
    margin-left: -3px;
    border-radius: 10px;
}

.timeline-item {
    padding: 10px 40px;
    position: relative;
    width: 50%;
}

.timeline-item::after {
    content: '';
    position: absolute;
    width: 25px;
    height: 25px;
    background-color: white;
    border: 4px solid var(--bs-primary);
    top: 15px;
    border-radius: 50%;
    z-index: 1;
}

.timeline-item-right::after {
    left: -12px;
}

.timeline-item:not(.timeline-item-right)::after {
    right: -12px;
}

.timeline-content {
    padding: 20px 30px;
    background-color: white;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.timeline-item-right {
    left: 50%;
}

.timeline-year {
    font-weight: bold;
    color: var(--bs-primary);
    margin-bottom: 10px;
}

@media screen and (max-width: 768px) {
    .timeline::after {
        left: 31px;
    }
    
    .timeline-item {
        width: 100%;
        padding-left: 70px;
        padding-right: 25px;
    }
    
    .timeline-item::after {
        left: 18px;
    }
    
    .timeline-item-right {
        left: 0;
    }
}

.mission-card {
    padding: 2.5rem;
    border-radius: 10px;
    background-color: white;
    box-shadow: 0 5px 25px rgba(0, 0, 0, 0.05);
    text-align: center;
    transition: all 0.3s ease;
}

.mission-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.mission-icon {
    width: 80px;
    height: 80px;
    background-color: rgba(13, 110, 253, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
}

.mission-icon i {
    font-size: 2rem;
    color: var(--bs-primary);
}

.mission-card h3 {
    color: var(--bs-primary);
    margin-bottom: 1rem;
    font-weight: 600;
}

.mission-card p {
    color: #666;
    line-height: 1.6;
}

.contact-section {
    padding: 60px 0;
    background: var(--bs-primary);
    color: #fff;
    border-radius: 10px;
    margin: 40px 0;
}

.contact-section h3 {
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 10px;
}

.contact-section p {
    margin-bottom: 0;
    opacity: 0.9;
}

.contact-section .btn-light {
    background: #fff;
    color: var(--bs-primary);
    border: none;
    padding: 12px 30px;
    font-weight: 500;
    border-radius: 4px;
    transition: all 0.3s ease;
}

.contact-section .btn-light:hover {
    background: #f8f9fa;
    transform: translateY(-2px);
}

@media (max-width: 768px) {
    .about-hero {
        padding: 60px 0;
        text-align: center;
    }
    
    .about-hero .d-flex {
        justify-content: center;
    }
    
    .about-hero-image {
        margin-top: 40px;
    }
    
    .expertise-card, .mission-card {
        margin-bottom: 20px;
    }
    
    .contact-section {
        text-align: center;
        padding: 40px 0;
    }
    
    .contact-section .text-lg-end {
        text-align: center !important;
        margin-top: 20px;
    }
}
</style>