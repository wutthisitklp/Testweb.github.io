<script setup>
import navber from '@/components/navber.vue';
</script>

<template>
    <navber />
    
    <!-- Breadcrumb Section -->
    <!---<section class="breadcrumb-section">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <h1>ติดต่อเรา</h1>
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="#">หน้าแรก</a></li>
                <li class="breadcrumb-item active" aria-current="page">ติดต่อเรา</li>
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </section>--->

    <!-- Contact Section -->
    <section class="contact-section">
      <div class="container">
        <div class="row">
          <div class="col-lg-7">
            <div class="contact-form">
              <h2>ส่งข้อความถึงเรา</h2>
              <p>มีคำถามหรือต้องการข้อมูลเพิ่มเติม? กรุณากรอกแบบฟอร์มด้านล่าง</p>
              
              <form>
                <div class="row">
                  <div class="col-md-6">
                    <div class="form-group">
                      <label for="name">ชื่อ-นามสกุล</label>
                      <input type="text" class="form-control" id="name" placeholder="กรุณากรอกชื่อ-นามสกุล">
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="form-group">
                      <label for="company">ชื่อบริษัท</label>
                      <input type="text" class="form-control" id="company" placeholder="กรุณากรอกชื่อบริษัท">
                    </div>
                  </div>
                </div>
                
                <div class="row">
                  <div class="col-md-6">
                    <div class="form-group">
                      <label for="email">อีเมล</label>
                      <input type="email" class="form-control" id="email" placeholder="กรุณากรอกอีเมล">
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="form-group">
                      <label for="phone">เบอร์โทรศัพท์</label>
                      <input type="tel" class="form-control" id="phone" placeholder="กรุณากรอกเบอร์โทรศัพท์">
                    </div>
                  </div>
                </div>
                
                <div class="form-group">
                  <label for="subject">หัวข้อ</label>
                  <input type="text" class="form-control" id="subject" placeholder="กรุณากรอกหัวข้อ">
                </div>
                
                <div class="form-group">
                  <label for="message">ข้อความ</label>
                  <textarea class="form-control" id="message" rows="5" placeholder="กรุณากรอกข้อความ"></textarea>
                </div>
                
                <button type="submit" class="btn btn-primary">ส่งข้อความ</button>
              </form>
            </div>
          </div>
          
          <div class="col-lg-5">
            <div class="contact-info">
              <h2>ข้อมูลติดต่อ</h2>
              <p>เรายินดีให้คำปรึกษาและตอบคำถามทุกข้อสงสัย</p>
              
              <div class="contact-details">
                <div class="contact-item">
                  <div class="contact-icon">
                    <i class="fa-solid fa-map-location-dot"></i>
                  </div>
                  <div class="contact-text">
                    <h4>บริษัท เจแอลอาร์ ควอลิตี้ จำกัด</h4>
                    <p>139 ซอยสุขุมวิท 95/1 ถนนสุขุมวิท<br>แขวงบางจาก เขตพระโขนง<br>กรุงเทพมหานคร 10260</p>
                  </div>
                </div>
                
                <div class="contact-item">
                  <div class="contact-icon">
                    <i class="fa-solid fa-circle-user"></i>
                  </div>
                  <div class="contact-text">
                    <h4>วิทยากร</h4>
                    <p>อาจารย์ลำพูน คำมูล (อ.อ๋อม)</p>
                  </div>
                </div>
                
                <div class="contact-item">
                  <div class="contact-icon">
                    <i class="fa-solid fa-phone"></i>
                  </div>
                  <div class="contact-text">
                    <h4>โทรศัพท์</h4>
                    <p>086-1451585</p>
                  </div>
                </div>
                
                <div class="contact-item">
                  <div class="contact-icon">
                    <i class="fa-solid fa-envelope"></i>
                  </div>
                  <div class="contact-text">
                    <h4>อีเมล</h4>
                    <p>jlrquality@gmail.com</p>
                  </div>
                </div>
              </div>
              
              
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Map Section -->
    <section class="map-section">
      <div class="container-fluid">
        <div class="row">
          <div class="col-12">
            <h2 class="text-center mb-4">แผนที่ตั้งบริษัท</h2>
            <div class="map-container">
              <!-- แผนที่ใหม่ที่อัพเดทแล้ว -->
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d940.3601738938017!2d100.62711599192869!3d13.978874192962023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d7e1906e92e39%3A0x11372e441e1c8dcc!2zMTI5IOC4o-C4seC4h-C4quC4tOC4lS3guJnguITguKPguJnguLLguKLguIEgMjAg4LiV4Liz4Lia4LilIOC4m-C4o-C4sOC4iuC4suC4mOC4tOC4m-C4seC4leC4ouC5jCDguK3guLPguYDguKDguK3guJjguLHguI3guJrguLjguKPguLUg4Lib4LiX4Li44Lih4LiY4Liy4LiZ4Li1IDEyMTMw!5e0!3m2!1sth!2sth!4v1756196532419!5m2!1sth!2sth"  width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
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
</template>

<style scoped>
/* Breadcrumb Section */
.breadcrumb-section {
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/src/assets/contact-bg.jpg') center/cover no-repeat;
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

/* Contact Section */
.contact-section {
  padding: 80px 0;
  background: #f8f9fa;
}

.contact-form, .contact-info {
  background: #fff;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
}

.contact-form h2, .contact-info h2 {
  font-size: 24px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 15px;
  position: relative;
  padding-bottom: 15px;
}

.contact-form h2::after, .contact-info h2::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 3px;
  background: #007bff;
}

.contact-form p, .contact-info p {
  color: #555;
  margin-bottom: 25px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  font-weight: 500;
  color: #2c3e50;
  margin-bottom: 8px;
}

.form-control {
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.form-control:focus {
  border-color: #007bff;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

.btn-primary {
  background: #007bff;
  border: none;
  padding: 12px 30px;
  font-weight: 500;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: #0069d9;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 123, 255, 0.3);
}

.contact-details {
  margin-bottom: 30px;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 20px;
}

.contact-icon {
  width: 50px;
  height: 50px;
  background: rgba(0, 123, 255, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  flex-shrink: 0;
}

.contact-icon i {
  font-size: 20px;
  color: #007bff;
}

.contact-text h4 {
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 5px;
}

.contact-text p {
  color: #555;
  margin-bottom: 0;
}

.business-hours {
  background: rgba(0, 123, 255, 0.05);
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #007bff;
}

.business-hours h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 15px;
}

.business-hours p {
  margin-bottom: 5px;
  color: #555;
}

/* Map Section */
.map-section {
  padding: 60px 0;
  background: #fff;
}

.map-section h2 {
  font-size: 32px;
  font-weight: 700;
  color: #2c3e50;
}

.map-container {
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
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
  /*margin-right: 10px;*/
  color: #007bff;
  /*margin-top: 4px;*/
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
  
  .contact-form, .contact-info {
    padding: 20px;
  }
}

@media (max-width: 768px) {
  .breadcrumb-section {
    padding: 60px 0 30px;
  }
  
  .contact-section {
    padding: 60px 0;
  }
  
  .contact-item {
    flex-direction: column;
    text-align: center;
  }
  
  .contact-icon {
    margin-right: 0;
    margin-bottom: 15px;
  }
  
  .map-section {
    padding: 40px 0;
  }
  
  .footer-widget {
    margin-bottom: 40px;
  }
}

@media (max-width: 576px) {
  .contact-form h2, .contact-info h2 {
    font-size: 22px;
  }
  
  .map-section h2 {
    font-size: 26px;
  }
}
</style>