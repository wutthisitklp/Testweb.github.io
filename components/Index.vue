<script setup>


</script>

<script setup>
// สามารถเพิ่ม script สำหรับ animation ได้ที่นี่หากต้องการ
</script>

<template>
  <div class="main-wrapper">
    <!-- Carousel Section -->
    <div class="carousel-wrapper">
      <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-overlay"></div>
        <!-- จุดบอกตำแหน่ง -->
        <div class="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active"
            aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1"
            aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2"
            aria-label="Slide 3"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3"
            aria-label="Slide 4"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="4"
            aria-label="Slide 5"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="5"
            aria-label="Slide 6"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="6"
            aria-label="Slide 7"></button>
        </div>

        <!-- เนื้อหารูป -->
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src="/src/assets/1.jpg" class="d-block w-100 carousel-img" alt="First slide">
          </div>
          <div class="carousel-item">
            <img src="/src/assets/5.jpg" class="d-block w-100 carousel-img" alt="Second slide">
          </div>
          <div class="carousel-item">
            <img src="/src/assets/13.jpg" class="d-block w-100 carousel-img" alt="Third slide">
          </div>
          <div class="carousel-item">
            <img src="/src/assets/16.jpg" class="d-block w-100 carousel-img" alt="Fourth slide">
          </div>
          <div class="carousel-item">
            <img src="/src/assets/22.jpg" class="d-block w-100 carousel-img" alt="Fifth slide">
          </div>
          <div class="carousel-item">
            <img src="/src/assets/27.jpg" class="d-block w-100 carousel-img" alt="Sixth slide">
          </div>
          <div class="carousel-item">
            <img src="/src/assets/32.jpg" class="d-block w-100 carousel-img" alt="Seventh slide">
          </div>
        </div>

        <!-- ปุ่มเลื่อน -->
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators"
          data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators"
          data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
    </div>

    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <h1 class="hero-title">บริษัท เจแอลอาร์ ควอลิตี้ จำกัด</h1>
            <p class="hero-description">
              บริษัท เจแอลอาร์ ควอลิตี้ จำกัด คือมืออาชีพทางด้านที่ปรึกษาระบบคุณภาพมาตรฐานต่างๆ 
              โดยที่ปรึกษาที่มีประสบการณ์ในสายงานตรงมากกว่า 25ปี และผ่านการเป็นที่ปรึกษาให้กับผู้ประกอบการที่ได้รับการรับรองมาแล้วมากกว่า 200 บริษัท 
              และในปัจจุบันบริษัทเรายังคงมุ่งมั่นที่จะช่วยเหลือผู้ประกอบการที่ต้องขอการรับรองระบบคุณภาพมาตรฐานต่างๆ เพื่อให้ได้รับการรับรอง และบุคลากรได้มีความรู้ 
              ความเข้าใจในมาตรฐานต่างๆ เพื่อช่วยยกระดับองค์กรให้ได้มาตรฐาน และคุณภาพสากล
            </p>
            <div class="hero-cta">
              
               <div class="nav-item">
            <RouterLink class="nav-link btn btn-outline-primary btn-lg cta-button" to="/about">อ่านเพิ่มเติม</RouterLink>
               </div>
            </div>
          </div>
          <div class="hero-image">
            <img src="/src/assets/45.jpg" alt="Hero Image" class="img-fluid hero-img">
            <div class="image-overlay"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="services-section">
      <div class="services-container">
        <!-- Main Header -->
        <div class="services-header">
          <h1>SERVICES</h1>
          <div class="divider"></div>
        </div>

        <!-- Services Row -->
        <div class="services-row">
          <!-- Service 1 -->
          <div class="service-card">
            <div class="service-content">
              <h2>ที่ปรึกษาระบบคุณภาพมาตรฐานต่างๆ</h2>
              <p class="subtitle"></p>
              <a href="#" class="read-more">อ่านเพิ่มเติม <i class="bi bi-chevron-right"></i></a>
            </div>
          </div>

          <!-- Service 2 -->
          <div class="service-card">
            <div class="service-content">
              <h2>ขอสถานที่ผลิตอาหาร อาหารเสริม เครื่องสำอาง และยาสมุนไพร</h2>
              <p class="subtitle"></p>
              <a href="#" class="read-more">อ่านเพิ่มเติม <i class="bi bi-chevron-right"></i></a>
            </div>
          </div>

          <!-- Service 3 -->
          <div class="service-card">
            <div class="service-content">
              <h2>วิทยากรฝึกอบรม</h2>
              <p class="subtitle"></p>
              <a href="#" class="read-more">อ่านเพิ่มเติม <i class="bi bi-chevron-right"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section class="standards-section">
      <div class="standards-container">
        <div class="header">
          <h1>มาตรฐานและระบบการจัดการ</h1>
          <p>บริการที่ปรึกษาและพัฒนาระบบมาตรฐานสากล</p>
        </div>

        <div class="standards-grid">
          <!-- มาตรฐานที่ 1 -->
          <div class="standard-card">
            <div class="standard-icon">
              <i class="bi bi-shield-check"></i>
            </div>
            <h3>GMP FDA (อย.)</h3>
            <p>มาตรฐานระบบการผลิตตามหลักเกณฑ์ของกฎหมายอาหาร</p>
          </div>

          <!-- มาตรฐานที่ 2 -->
          <div class="standard-card">
            <div class="standard-icon">
              <i class="bi bi-award"></i>
            </div>
            <h3>ISO 9001:2015</h3>
            <p>มาตรฐานระบบการจัดการคุณภาพ (Quality Management System: QMS)</p>
          </div>

          <!-- มาตรฐานที่ 3 -->
          <div class="standard-card">
            <div class="standard-icon">
              <i class="bi bi-globe"></i>
            </div>
            <h3>BRCGS (Food & Packaging)</h3>
            <p>มาตรฐานสากลที่เน้นเรื่องความปลอดภัยด้านอาหาร (BRCGS Global Standard for Food Safety)</p>
          </div>

          <!-- มาตรฐานที่ 4 -->
          <div class="standard-card">
            <div class="standard-icon">
              <i class="bi bi-tree"></i>
            </div>
            <h3>ISO 14001:2015</h3>
            <p>มาตรฐานสากลสำหรับระบบการจัดการสิ่งแวดล้อม (Environmental Management System)</p>
          </div>

          <!-- มาตรฐานที่ 5 -->
          <div class="standard-card">
            <div class="standard-icon">
              <i class="bi bi-droplet"></i>
            </div>
            <h3>GMP Asean Cosmetic</h3>
            <p>มาตรฐานการรับรองคุณภาพในการผลิตเครื่องสำอางที่ได้รับการยอมรับในระดับ ASEAN</p>
          </div>

          <!-- มาตรฐานที่ 6 -->
          <div class="standard-card">
            <div class="standard-icon">
              <i class="bi bi-check-circle"></i>
            </div>
            <h3>GHPs Codex</h3>
            <p>มาตรฐานหลักเกณฑ์และวิธีการปฏิบัติสุขอนามัยในการผลิตอาหาร</p>
          </div>

          <!-- มาตรฐานที่ 7 -->
          <div class="standard-card">
            <div class="standard-icon">
              <i class="bi bi-clipboard2-pulse"></i>
            </div>
            <h3>HACCP Codex</h3>
            <p>มาตรฐานระบบการวิเคราะห์อันตรายและจุดวิกฤตที่ต้องควบคุมในการผลิตอาหาร</p>
          </div>

          <!-- มาตรฐานที่ 8 -->
          <div class="standard-card">
            <div class="standard-icon">
              <i class="bi bi-shield-lock"></i>
            </div>
            <h3>ISO 22000:2018</h3>
            <p>มาตรฐานระบบการจัดการความปลอดภัยของอาหาร (Food Safety Management System)</p>
          </div>

          <!-- มาตรฐานที่ 9 -->
          <div class="standard-card">
            <div class="standard-icon">
              <i class="bi bi-star"></i>
            </div>
            <h3>FSSC 22000</h3>
            <p>มาตรฐานความปลอดภัยด้านอาหารที่ได้รับการยอมรับในระดับสากล (Food Safety System Certification 22000)</p>
          </div>

          <!-- มาตรฐานที่ 10 -->
          <div class="standard-card">
            <div class="standard-icon">
              <i class="bi bi-palette"></i>
            </div>
            <h3>ISO 22716:2007</h3>
            <p>มาตรฐานสากลที่เกี่ยวกับหลักเกณฑ์วิธีการปฏิบัติที่ดีในการผลิต (GMP) สำหรับผลิตภัณฑ์เครื่องสำอาง</p>
          </div>

          <!-- มาตรฐานที่ 11 -->
          <div class="standard-card">
            <div class="standard-icon">
              <i class="bi bi-people"></i>
            </div>
            <h3>Social compliance</h3>
            <p>การประเมินแนวปฏิบัติและผลการดำเนินงานด้านสังคมและจริยธรรมขององค์กร</p>
          </div>
        </div>
      </div>
    </section>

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
  </div>
</template>

<style scoped>
/* ตัวแปรสี */
:root {
  --primary-color: #2563eb;
  --primary-light: #3b82f6;
  --primary-dark: #1d4ed8;
  --secondary-color: #10b981;
  --dark-color: #1e293b;
  --light-color: #f8fafc;
  --gray-color: #64748b;
}

/* Base Styles */
.main-wrapper {
  overflow-x: hidden;
  font-family: 'Sarabun', sans-serif;
}

/* Carousel Styles */
.carousel-wrapper {
  position: relative;
  max-width: 100%;
  margin: 0 auto;
}

.carousel-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  
  z-index: 1;
}

.carousel-img {
  height: 700px;
  object-fit: cover;
  filter: brightness(0.9);
  transition: filter 0.3s ease;
}

.carousel-item:hover .carousel-img {
  filter: brightness(1);
}

.carousel-indicators button {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin: 0 8px;
  background-color: rgba(255,255,255,0.5);
  border: none;
  transition: all 0.3s ease;
}

.carousel-indicators button.active {
  background-color: var(--primary-color);
  transform: scale(1.2);
}

.carousel-control-prev,
.carousel-control-next {
  width: 50px;
  height: 50px;
  background-color: rgba(255,255,255,0.2);
  border-radius: 50%;
  top: 50%;
  transform: translateY(-50%);
  transition: all 0.3s ease;
  backdrop-filter: blur(5px);
}

.carousel-control-prev:hover,
.carousel-control-next:hover {
  background-color: var(--primary-color);
}

/* Hero Section */
.hero-section {
  padding: 6rem 0;
  background: linear-gradient(135deg, #f9fafb 0%, #eef2ff 100%);
  position: relative;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('/src/assets/pattern.svg') repeat;
  opacity: 0.05;
  pointer-events: none;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.hero-content {
  display: flex;
  align-items: center;
  gap: 3rem;
  position: relative;
  z-index: 2;
}

.hero-text {
  flex: 1;
  padding-right: 2rem;
}

.hero-title {
  font-size: 2.4rem;
  font-weight: 800;
  color: var(--dark-color);
  margin-bottom: 1.5rem;
  line-height: 1.2;
  position: relative;
  display: inline-block;
}

.hero-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 0;
  width: 80px;
  height: 4px;
  background-color: var(--primary-color);
  border-radius: 2px;
}

.hero-description {
  font-size: 1.15rem;
  color: var(--gray-color);
  line-height: 1.8;
  margin-bottom: 2rem;
}

.hero-cta {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.cta-button {
  border-radius: 50px;
  padding: 0.8rem 2rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.cta-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
}

.btn-primary {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}

.btn-primary:hover {
  background-color: var(--primary-dark);
  border-color: var(--primary-dark);
}

.btn-outline-primary {
  color: var(--primary-color);
  border-color: var(--primary-color);
}

.btn-outline-primary:hover {
  background-color: var(--primary-color);
  color: rgb(8, 136, 248);
}

.hero-image {
  flex: 1;
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.hero-image:hover {
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 30px 60px -10px rgba(0, 0, 0, 0.2);
}

.hero-img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.5s ease;
}

.hero-image:hover .hero-img {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to right, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%);
}

/* Services Section */
.services-section {
  padding: 5rem 0;
  background-color: white;
  position: relative;
}

.services-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.services-header {
  text-align: center;
  margin-bottom: 3rem;
}

.services-header h1 {
  font-size: 2.8rem;
  color: var(--dark-color);
  font-weight: 800;
  margin-bottom: 1rem;
  position: relative;
}

.services-header h1::after {
  content: '';
  position: absolute;
  bottom: -15px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 4px;
  background-color: var(--primary-color);
  border-radius: 2px;
}

.divider {
  width: 80px;
  height: 4px;
  background-color: var(--primary-color);
  margin: 0 auto 2rem;
  border-radius: 2px;
}

.services-row {
  display: flex;
  gap: 2rem;
  justify-content: center;
}

.service-card {
  flex: 1;
  min-width: 300px;
  background-color: white;
  border-radius: 12px;
  padding: 2.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  border-left: 4px solid var(--primary-color);
  position: relative;
  overflow: hidden;
}

.service-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.05) 0%, rgba(37, 99, 235, 0.01) 100%);
  z-index: 0;
}

.service-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
}

.service-content {
  position: relative;
  z-index: 1;
}

.service-content h2 {
  font-size: 1.5rem;
  color: var(--dark-color);
  margin-bottom: 1rem;
  font-weight: 700;
}

.read-more {
  color: var(--primary-color);
  text-decoration: none;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  transition: all 0.3s ease;
}

.read-more i {
  margin-left: 0.5rem;
  transition: transform 0.3s ease;
}

.read-more:hover {
  color: var(--primary-dark);
}

.read-more:hover i {
  transform: translateX(5px);
}

/* Standards Section */
.standards-section {
  padding: 5rem 0;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
}

.standards-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.header {
  text-align: center;
  margin-bottom: 3rem;
}

.header h1 {
  font-size: 2.5rem;
  color: var(--dark-color);
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.header p {
  font-size: 1.2rem;
  color: var(--gray-color);
}

.standards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.standard-card {
  background-color: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  border-top: 4px solid var(--primary-color);
  text-align: center;
}

.standard-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
}

.standard-icon {
  margin-bottom: 1.5rem;
}

.standard-card i {
  font-size: 2.5rem;
  color: var(--primary-color);
  display: inline-block;
  transition: all 0.3s ease;
}

.standard-card:hover i {
  transform: scale(1.1);
}

.standard-card h3 {
  font-size: 1.4rem;
  color: var(--dark-color);
  margin-bottom: 1rem;
  font-weight: 700;
}

.standard-card p {
  color: var(--gray-color);
  line-height: 1.7;
}

/* Footer */
.site-footer {
  background-color: var(--dark-color);
  color: white;
  padding: 4rem 0 2rem;
}

.site-footer h5 {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: white;
}

.site-footer a {
  color: #e2e8f0;
  transition: color 0.3s ease;
}

.site-footer a:hover {
  color: var(--primary-light);
  text-decoration: none;
}

.social-icons a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  margin-right: 0.75rem;
  transition: all 0.3s ease;
}

.social-icons a:hover {
  background-color: var(--primary-color);
  transform: translateY(-3px);
}

.social-icons i {
  font-size: 1.2rem;
}

/* Responsive Design */
@media (max-width: 1200px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .services-header h1,
  .header h1 {
    font-size: 2.3rem;
  }
}

@media (max-width: 992px) {
  .hero-content {
    flex-direction: column;
  }
  
  .hero-text {
    text-align: center;
    padding-right: 0;
    margin-bottom: 3rem;
  }
  
  .hero-title::after {
    left: 50%;
    transform: translateX(-50%);
  }
  
  .hero-cta {
    justify-content: center;
  }
  
  .hero-image {
    max-width: 80%;
  }
  
  .services-row {
    flex-direction: column;
    align-items: center;
  }
  
  .service-card {
    width: 100%;
    max-width: 500px;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-description {
    font-size: 1rem;
  }
  
  .services-header h1,
  .header h1 {
    font-size: 2rem;
  }
  
  .carousel-img {
    height: 400px;
  }
}

@media (max-width: 576px) {
  .hero-title {
    font-size: 1.8rem;
  }
  
  .cta-button {
    width: 100%;
    margin-bottom: 0.5rem;
  }
  
  .carousel-img {
    height: 300px;
  }
}
.site-footer {
  background-color: var(--dark-color);
  color: white;
  padding: 4rem 0 2rem;
}

.site-footer h5 {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: white;
}

.site-footer a {
  color: #e2e8f0;
  transition: color 0.3s ease;
}

.site-footer a:hover {
  color: var(--primary-light);
  text-decoration: none;
}

.social-icons a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  margin-right: 0.75rem;
  transition: all 0.3s ease;
}

.social-icons a:hover {
  background-color: var(--primary-color);
  transform: translateY(-3px);
}

.social-icons i {
  font-size: 1.2rem;
}
</style>


