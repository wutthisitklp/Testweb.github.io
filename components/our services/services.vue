<script setup>
import navber from '@/components/navber.vue';
</script>

<template>
    <navber />
    
    <!-- Breadcrumb Section -->
    <section class="breadcrumb-section">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <h1>บริการของเรา</h1>
            
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section - แนวตั้ง -->
    <section class="services-vertical-section">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <!-- Service 1 -->
            <div class="vertical-service-item">
              <div class="row align-items-center">
                <div class="col-lg-6">
                  <div class="service-image">
                    <img src="/src/assets/1.jpg" alt="ที่ปรึกษาระบบคุณภาพมาตรฐานต่างๆ" class="img-fluid">
                  </div>
                </div>
                <div class="col-lg-6">
                  <div class="service-content">
                    <h2>ที่ปรึกษาระบบคุณภาพมาตรฐานต่างๆ</h2>
                    <p>บริษัท เจแอลอาร์ ควอลิตี้ จำกัด ให้บริการที่ปรึกษาด้านระบบคุณภาพมาตรฐานต่างๆ อย่างครบวงจร</p>
                    <ul class="service-features">
                      <li><span class="feature-number"></span>เข้าช่วยดูพื้นที่ โครงสร้าง ให้คำปรึกษาในการปรับปรุง เพื่อให้สอดคล้องกับข้อกำหนดของมาตรฐานที่ต้องการขอการรับรอง</li>
                      <li><span class="feature-number"></span>เข้าช่วยฝึกอบรมบุคลากรในองค์กร ให้มีความรู้ ความเข้าใจในข้อกำหนดตามมาตรฐานที่ต้องการขอการรับรอง</li>
                      <li><span class="feature-number"></span>ช่วยจัดทำคู่มือเอกสารต่างๆตามข้อกำหนดที่ต้องการขอการรับรอง เช่น Quality Procedure, Work Instruction, Support Document, Form</li>
                      <li><span class="feature-number"></span>เข้าช่วยทำ Internal Audit / Pre-Audit เพื่อให้มีความพร้อมในทุกๆด้าน ก่อนการตรวจประเมินเพื่อขอการรับรอง</li>
                      <li><span class="feature-number"></span>เข้าร่วมในวันตรวจประเมินเพื่อขอการรับรอง เพื่อให้ผู้ประกอบการมีความมั่นใจในการตรวจประเมิน ตลอดจนช่วยแก้ไขข้อบกพร่องที่พบในการตรวจประเมิน จนถึงได้รับการรับรอง</li>
                    </ul>
                    <a href="#" class="service-detail-btn">สอบถามรายละเอียด <i class="bi bi-arrow-right"></i></a>
                  </div>
                </div>
              </div>
            </div>

            <!-- Service 2 -->
            <div class="vertical-service-item">
              <div class="row align-items-center">
                <div class="col-lg-6">
                  <div class="service-image">
                    <img src="/src/assets/5.jpg" alt="ขออนุญาตสถานที่ผลิต" class="img-fluid">
                  </div>
                </div>
                <div class="col-lg-6">
                  <div class="service-content">
                    <h2>ขออนุญาตสถานที่ผลิตอาหาร, อาหารเสริม, เครื่องสำอาง และยาสมุนไพร</h2>
                    <p>บริการครบวงจรสำหรับการขออนุญาตสถานที่ผลิตตามมาตรฐาน อย.</p>
                    <ul class="service-features">
                      <li><span class="feature-icon"><i class="bi bi-building"></i></span>ช่วยออกแบบแปลนก่อสร้าง เพื่อให้สอดคล้องกับข้อกำหนดในการขออนุญาตสถานที่ผลิตอาหาร, เสริมอาหาร, เครื่องสำอาง และยาสมุนไพร</li>
                      <li><span class="feature-icon"><i class="bi bi-folder"></i></span>ดำเนินการรวบรวม และจัดทำเอกสารคู่มือ บันทึกต่างๆ เพื่อใช้ในการยื่นขออนุญาตกับ อย.</li>
                      <li><span class="feature-icon"><i class="bi bi-clipboard-check"></i></span>เข้าร่วมตรวจประเมินกับลูกค้าในวันตรวจประเมินเพื่อขออนุญาตสถานที่ผลิต</li>
                    </ul>
                    <a href="#" class="service-detail-btn">สอบถามรายละเอียด <i class="bi bi-arrow-right"></i></a>
                  </div>
                </div>
              </div>
            </div>

            <!-- Service 3 -->
            <div class="vertical-service-item">
              <div class="row align-items-center">
                <div class="col-lg-6">
                  <div class="service-image">
                    <img src="/src/assets/อบรม บริษัทยูไนเต็ด.jpg" alt="วิทยากรฝึกอบรม" class="img-fluid">
                  </div>
                </div>
                <div class="col-lg-6">
                  <div class="service-content">
                    <h2>วิทยากรฝึกอบрам (Inhouse Training)</h2>
                    <p>บริการฝึกอบรมภายในองค์กรโดยวิทยากรผู้มีประสบการณ์</p>
                    <ul class="service-features">
                      <li><span class="feature-icon"><i class="bi bi-person-badge"></i></span>วิทยากรฝึกอบรมภายในองค์กรตามข้อกำหนดระบบคุณภาพมาตรฐานต่างๆ</li>
                      <li><span class="feature-icon"><i class="bi bi-mortarboard"></i></span>บรรยาย และ Workshop เพื่อให้บุคลากรมีความรู้ ความเข้าใจในข้อกำหนด</li>
                      <li><span class="feature-icon"><i class="bi bi-award"></i></span>ผู้เข้าร่วมฝึกอบรมทุกคนได้รับใบ Certificate ตามหลักสูตร หลังผ่านการฝึกอบรม</li>
                    </ul>
                    <a href="#" class="service-detail-btn">สอบถามรายละเอียด <i class="bi bi-arrow-right"></i></a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    <!-- Standards Section -->
    <section class="standards-section">
      <div class="container">
        <div class="row">
          <div class="col-12 text-center">
            <h2 class="section-title">มาตรฐานที่เราที่ปรึกษา</h2>
            <p class="section-subtitle">เราให้คำปรึกษาด้านระบบมาตรฐานต่างๆ อย่างมืออาชีพ</p>
          </div>
        </div>
        <div class="row justify-content-center">
          <div class="col-lg-2 col-md-3 col-4 mb-4" v-for="(standard, index) in standards" :key="index">
            <div class="standard-item">
              <div class="standard-icon">
                <i :class="standard.icon"></i>
              </div>
              <p class="standard-name">{{ standard.name }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    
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

<script>
export default {
  data() {
    return {
      standards: [
        { icon: 'bi bi-shield-check', name: 'GMP FDA (อย.) ' },
        { icon: 'bi bi-award', name: 'GHPs Codex' },
        { icon: 'bi bi-globe', name: 'HACCP Codex ' },
        { icon: 'bi bi-tree', name: 'ISO 9001:2015' },
        { icon: 'bi bi-droplet', name: 'ISO 22000:2018' },
        { icon: 'bi bi-check-circle', name: 'FSSC 22000' },
        { icon: 'bi bi-clipboard-check', name: 'BRCGS' },
        { icon: 'bi bi-shield-lock', name: 'ISO 22716:2007' },
        { icon: 'bi bi-star', name: 'GMP Asean Cosmetic' },
        { icon: 'bi bi-palette', name: 'ISO 14001:2015' },
        { icon: 'bi bi-palette', name: 'Social compliance' }
      ]
    }
  }
}
</script>

<style scoped>
/* Breadcrumb Section */
.breadcrumb-section {
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/src/assets/32.jpg') center/cover no-repeat;
  padding: 80px 0 40px;
  color: #fff;
  text-align: center;
}

.breadcrumb-section h1 {
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 15px;
}

.breadcrumb {
  justify-content: center;
  background: transparent;
  margin-bottom: 0;
  padding: 0;
}

.breadcrumb-item a {
  color: #fff;
  text-decoration: none;
}

.breadcrumb-item.active {
  color: #f8f9fa;
}

.breadcrumb-item + .breadcrumb-item::before {
  color: rgba(255, 255, 255, 0.7);
}

/* Services Vertical Section */
.services-vertical-section {
  padding: 80px 0;
  background: #f8f9fa;
}

.vertical-service-item {
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 40px;
  transition: all 0.3s ease;
}

.vertical-service-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
}

.service-image {
  padding: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.service-image img {
  width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.service-content {
  padding: 30px;
}

.service-content h2 {
  font-size: 24px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 20px;
  position: relative;
  padding-bottom: 15px;
}

.service-content h2::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 3px;
  background: #007bff;
}

.service-content p {
  color: #555;
  line-height: 1.8;
  margin-bottom: 25px;
  font-size: 16px;
}

.service-features {
  list-style: none;
  padding: 0;
  margin-bottom: 25px;
}

.service-features li {
  margin-bottom: 15px;
  color: #555;
  display: flex;
  align-items: flex-start;
  line-height: 1.6;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 6px;
  border-left: 4px solid #007bff;
}

.feature-number {
  background: #007bff;
  color: white;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  font-weight: 600;
  flex-shrink: 0;
  font-size: 14px;
}

.feature-icon {
  background: #007bff;
  color: white;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  flex-shrink: 0;
  font-size: 16px;
}

.service-detail-btn {
  display: inline-flex;
  align-items: center;
  color: #007bff;
  text-decoration: none;
  font-weight: 500;
  font-size: 16px;
  transition: all 0.3s ease;
  padding: 12px 25px;
  border: 2px solid #007bff;
  border-radius: 6px;
  background: transparent;
}

.service-detail-btn:hover {
  background: #007bff;
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 123, 255, 0.3);
}

.service-detail-btn i {
  margin-left: 8px;
  transition: transform 0.3s ease;
}

.service-detail-btn:hover i {
  transform: translateX(5px);
}

/* Standards Section */
.standards-section {
  padding: 60px 0;
  background: #fff;
}

.section-title {
  font-size: 32px;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 15px;
}

.section-subtitle {
  color: #666;
  font-size: 18px;
  margin-bottom: 40px;
}

.standard-item {
  text-align: center;
  padding: 20px 15px;
  border-radius: 10px;
  transition: all 0.3s ease;
}

.standard-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.standard-icon {
  width: 70px;
  height: 70px;
  background: rgba(59, 130, 246, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 15px;
}

.standard-icon i {
  font-size: 28px;
  color: #3b82f6;
}

.standard-name {
  font-weight: 500;
  color: #2c3e50;
  margin-bottom: 0;
  font-size: 14px;
}

/* Contact Section */
.contact-section {
  padding: 60px 0;
  background: #007bff;
  color: #fff;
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
  color: #007bff;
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

/* Footer */
.footer {
  background: #2c3e50;
  color: #fff;
  padding: 60px 0 20px;
}

.footer-widget {
  margin-bottom: 30px;
}

.footer-widget h4 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 20px;
  position: relative;
  padding-bottom: 10px;
}

.footer-widget h4::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 40px;
  height: 2px;
  background: #007bff;
}

.footer-widget p {
  color: #bdc3c7;
  line-height: 1.6;
  margin-bottom: 20px;
}

.footer-widget ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-widget ul li {
  margin-bottom: 10px;
}

.footer-widget ul li a {
  color: #bdc3c7;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer-widget ul li a:hover {
  color: #007bff;
}

.social-links {
  margin-top: 20px;
}

.social-links a {
  display: inline-block;
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  color: #fff;
  text-align: center;
  line-height: 36px;
  margin-right: 10px;
  transition: all 0.3s ease;
}

.social-links a:hover {
  background: #007bff;
  transform: translateY(-3px);
}

.contact-info p {
  display: flex;
  align-items: flex-start;
  margin-bottom: 15px;
}

.contact-info i {
  margin-right: 10px;
  color: #007bff;
  margin-top: 4px;
}

.copyright {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 20px;
  margin-top: 20px;
  text-align: center;
  color: #bdc3c7;
}

/* Responsive Styles */
@media (max-width: 992px) {
  .breadcrumb-section h1 {
    font-size: 30px;
  }
  
  .service-content h2 {
    font-size: 22px;
  }
  
  .service-image {
    padding: 20px;
  }
}

@media (max-width: 768px) {
  .breadcrumb-section {
    padding: 60px 0 30px;
  }
  
  .services-vertical-section {
    padding: 60px 0;
  }
  
  .service-content {
    padding: 20px;
  }
  
  .service-features li {
    font-size: 14px;
    padding: 10px;
  }
  
  .feature-number,
  .feature-icon {
    width: 26px;
    height: 26px;
    font-size: 12px;
    margin-right: 12px;
  }
  
  .contact-section {
    text-align: center;
    padding: 40px 0;
  }
  
  .contact-section .text-lg-end {
    text-align: center !important;
    margin-top: 20px;
  }
  
  .footer-widget {
    margin-bottom: 40px;
  }
}

@media (max-width: 576px) {
  .service-content h2 {
    font-size: 20px;
  }
  
  .section-title {
    font-size: 26px;
  }
  
  .standard-item {
    padding: 15px 10px;
  }
  
  .standard-icon {
    width: 60px;
    height: 60px;
  }
  
  .standard-icon i {
    font-size: 24px;
  }
  
  .service-detail-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>