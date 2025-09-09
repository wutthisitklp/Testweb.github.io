<script setup>
import navber from '@/components/navber.vue';
import { onMounted, ref } from 'vue';

// ข้อมูลมาตรฐานสากล
const standards = ref([
  {
    id: 'iso-9001',
    title: 'มาตรฐานระบบบริหารงานคุณภาพ ISO 9001:2015',
    excerpt: 'ระบบบริหารคุณภาพ (Quality Management System) ที่เป็นมาตรฐานสากลที่องค์กรทั่วโลกนำไปใช้',
    image: '/src/assets/Presentation JLR QUALITY CO.,LTD   26.06.2025  Rev.02_Page7.jpg',
    date: '1 มิถุนายน 2566',
    tabs: [
      {
        id: 'intro',
        title: 'บทนำ',
        content: `
          <p>ISO 9001 คือระบบบริหารคุณภาพ (Quality Management System) ซึ่งเป็นมาตรฐานสากลที่องค์กรทั่วโลกนำไปใช้</p>
          <p class="mt-3 p-3 bg-light rounded border">
            <strong>ข้อมูลจากรูปภาพ:</strong><br>
            ISO 9001 คือระบบบริหารคุณภาพ (Quality Management System) ซึ่งเป็นมาตรฐานสากลที่องค์กรทั่วโลกนำไปใช้<br>
            และเป็นมาตรฐานที่สามารถประยุกต์ใช้ได้กับทุกองค์กร ไม่ว่าจะเป็นภาคผลิตหรือภาคบริการ<br>
            เป็นองค์กรขนาดเล็กหรือขนาดใหญ่ มาตรฐาน ISO จัดทำและพัฒนาโดยองค์กรระหว่างประเทศว่าด้วยมาตรฐาน<br>
            (The International Organization for Standardization) ซึ่งเป็นองค์กรระหว่างประเทศที่เป็นองค์กรอิสระ<br>
            มีสำนักงานใหญ่อยู่ที่กรุงเจนีวา ประเทศสวิตเซอร์แลนด์ และมีประเทศสมาชิกกว่า 164 ประเทศ
          </p>
        `
      },
      {
        id: 'benefits',
        title: 'ประโยชน์',
        content: `
          <h4>ประโยชน์ของการนำ ISO 9001:2015 ไปใช้</h4>
          <p>ISO 9001 เป็นมาตรฐานระบบการจัดการคุณภาพ (QMS) ที่เป็นที่ยอมรับในระดับสากล ซึ่งจะเป็นประโยชน์ต่อองค์กรทุกขนาด 
          ออกแบบมาเพื่อเป็นเครื่องมือในการปรับปรุงธุรกิจให้มีประสิทธิภาพ การรับรองการจัดการคุณภาพ ISO 9001 สามารถช่วยคุณในการ:</p>
          <ol>
            <li>ปรับปรุงการทำงานอย่างต่อเนื่อง ลดต้นทุน และเพิ่มผลกำไร</li>
            <li>เพิ่มขีดความสามารถในการแข่งขัน</li>
            <li>ทำให้ลูกค้ามีความพึงพอใจมากขึ้น</li>
            <li>เพิ่มจำนวนลูกค้า</li>
            <li>มีความสามารถปรับตัวเข้ากับสถานการณ์ต่างๆ ของตลาด และสร้างโครงการที่ยั่งยืน</li>
            <li>แสดงให้เห็นถึงการกำกับดูแลกิจการที่ยั่งยืนตามหลักธรรมาภิบาลกับผู้ที่เกี่ยวข้องตลอดจนเพิ่มประสิทธิภาพการทำงาน</li>
          </ol>
        `
      },
      {
        id: 'requirements',
        title: 'ข้อกำหนด',
        content: `
          <h4>ข้อกำหนดหลักของ ISO 9001:2015</h4>
          <ul>
            <li>บริบทขององค์กร (Context of the organization)</li>
            <li>ความเป็นผู้นำ (Leadership)</li>
            <li>การวางแผน (Planning)</li>
            <li>การสนับสนุน (Support)</li>
            <li>การดำเนินการ (Operation)</li>
            <li>การประเมินผลการดำเนินการ (Performance evaluation)</li>
            <li>การปรับปรุง (Improvement)</li>
          </ul>
          <p>มาตรฐานนี้ใช้แนวทางกระบวนการที่เน้นการคิดเชิงความเสี่ยง (risk-based thinking) 
          และการปรับปรุงอย่างต่อเนื่องเพื่อเพิ่มความพึงพอใจของลูกค้า</p>
        `
      },
      {
        id: 'implementation',
        title: 'การนำไปปฏิบัติ',
        content: `
          <h4>ขั้นตอนการนำ ISO 9001:2015 ไปปฏิบัติ</h4>
          <ol>
            <li>การวิเคราะห์บริบทขององค์กรและความคาดหวังของลูกค้า</li>
            <li>การกำหนดนโยบายและวัตถุประสงค์ด้านคุณภาพ</li>
            <li>การวางแผนและการออกแบบระบบ</li>
            <li>การดำเนินการตามแผนและกระบวนการ</li>
            <li>การตรวจสอบและติดตามผล</li>
            <li>การทบทวนโดยการบริหาร</li>
            <li>การปรับปรุงอย่างต่อเนื่อง</li>
          </ol>
        `
      }
    ]
  },
  {
    id: 'iso-14001',
    title: 'มาตรฐานระบบการจัดการสิ่งแวดล้อม ISO 14001:2015',
    excerpt: 'ระบบการจัดการสิ่งแวดล้อม (Environmental Management System) สำหรับการพัฒนาอย่างยั่งยืน',
    image: '/src/assets/Presentation JLR QUALITY CO.,LTD   26.06.2025  Rev.02_Page8.jpg',
    date: '15 มิถุนายน 2566',
    tabs: [
      {
        id: 'intro',
        title: 'บทนำ',
        content: `
          <p>ISO 14001 คือ มาตรฐานสากลสำหรับระบบการจัดการสิ่งแวดล้อม (Environmental Management System หรือ EMS) 
          ที่ช่วยให้องค์กรสามารถบริหารจัดการผลกระทบต่อสิ่งแวดล้อมได้อย่างมีประสิทธิภาพ</p>
          <p class="mt-3 p-3 bg-light rounded border">
            <strong>ข้อมูลจากรูปภาพ:</strong><br>
            ISO 14001 คือ มาตรฐานสากลสำหรับระบบการจัดการสิ่งแวดล้อม<br>
            (Environmental Management System หรือ EMS) ที่ช่วยให้<br>
            องค์กรสามารถบริหารจัดการผลกระทบต่อสิ่งแวดล้อมได้อย่างมีประสิทธิภาพ<br>
            โดยมีเป้าหมายเพื่อลดผลกระทบทางลบต่อสิ่งแวดล้อมจากการดำเนินงานของ<br>
            องค์กร และส่งเสริมการพัฒนาอย่างยั่งยืน
          </p>
        `
      },
      {
        id: 'benefits',
        title: 'ประโยชน์',
        content: `
          <h4>ประโยชน์ของการนำ ISO 14001:2015 ไปใช้</h4>
          <ul>
            <li>ลดผลกระทบต่อสิ่งแวดล้อมจากการดำเนินงานขององค์กร</li>
            <li>เป็นไปตามข้อกำหนดกฎหมายและระเบียบข้อบังคับด้านสิ่งแวดล้อม</li>
            <li>ลดต้นทุนจากการใช้ทรัพยากรอย่างมีประสิทธิภาพ</li>
            <li>เพิ่มขีดความสามารถในการแข่งขันในตลาดโลก</li>
            <li>สร้างภาพลักษณ์ที่ดีให้กับองค์กร</li>
            <li>ส่งเสริมการพัฒนาอย่างยั่งยืน</li>
            <li>เพิ่มความน่าเชื่อถือให้กับลูกค้าและผู้มีส่วนได้ส่วนเสีย</li>
          </ul>
        `
      },
      {
        id: 'requirements',
        title: 'ข้อกำหนด',
        content: `
          <h4>ข้อกำหนดหลักของ ISO 14001:2015</h4>
          <ul>
            <li>บริบทขององค์กร (Context of the organization)</li>
            <li>ความเป็นผู้นำ (Leadership)</li>
            <li>การวางแผน (Planning)</li>
            <li>การสนับสนุน (Support)</li>
            <li>การดำเนินการ (Operation)</li>
            <li>การประเมินผลการดำเนินการ (Performance evaluation)</li>
            <li>การปรับปรุง (Improvement)</li>
          </ul>
          <p>มาตรฐานนี้ใช้แนวทางกระบวนการที่เน้นการคิดเชิงความเสี่ยงและโอกาส 
          รวมถึงการพิจารณาผลกระทบต่อสิ่งแวดล้อมตลอดวงจรชีวิตของผลิตภัณฑ์และบริการ</p>
        `
      },
      {
        id: 'implementation',
        title: 'การนำไปปฏิบัติ',
        content: `
          <h4>ขั้นตอนการนำ ISO 14001:2015 ไปปฏิบัติ</h4>
          <ol>
            <li>การวิเคราะห์บริบทขององค์กรและประเด็นสิ่งแวดล้อม</li>
            <li>การกำหนดนโยบายและวัตถุประสงค์ด้านสิ่งแวดล้อม</li>
            <li>การระบุaspectsและผลกระทบด้านสิ่งแวดล้อม</li>
            <li>การกำหนดกฎหมายและข้อกำหนดที่เกี่ยวข้อง</li>
            <li>การวางแผนและการออกแบบระบบ</li>
            <li>การดำเนินการตามแผนและโปรแกรม</li>
            <li>การตรวจสอบและติดตามผล</li>
            <li>การทบทวนโดยการบริหาร</li>
            <li>การปรับปรุงอย่างต่อเนื่อง</li>
          </ol>
        `
      }
    ]
  }
]);

const activeStandard = ref(null);
const showStandardDetail = ref(false);
const activeTab = ref('intro');
const zoomedImage = ref(null); // สำหรับเก็บ URL ของรูปที่ต้องการซูม

// ฟังก์ชันเปิดรายละเอียดมาตรฐาน
const openStandardDetail = (standardId) => {
  const standard = standards.value.find(s => s.id === standardId);
  if (standard) {
    activeStandard.value = standard;
    activeTab.value = standard.tabs[0].id; // ตั้งค่าแท็บแรกเป็นค่าเริ่มต้น
    showStandardDetail.value = true;
    // อัพเดท URL โดยไม่ทำให้หน้า reload
    window.history.pushState(null, null, `#${standardId}`);
    // เลื่อนไปด้านบน
    window.scrollTo(0, 0);
  }
};

// ฟังก์ชันปิดรายละเอียดมาตรฐาน
const closeStandardDetail = () => {
  showStandardDetail.value = false;
  activeStandard.value = null;
  // คืนค่า URL กลับสู่สถานะปกติ
  window.history.pushState(null, null, ' ');
};

// ฟังก์ชันเปลี่ยนแท็บ
const changeTab = (tabId) => {
  activeTab.value = tabId;
};

// ฟังก์ชันซูมรูปภาพ
const zoomImage = (imageUrl) => {
  zoomedImage.value = imageUrl;
};

// ฟังก์ชันปิดซูมรูปภาพ
const closeZoom = () => {
  zoomedImage.value = null;
};

// ตรวจสอบ hash เมื่อโหลดหน้า
onMounted(() => {
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const standard = standards.value.find(s => s.id === hash);
    if (standard) {
      openStandardDetail(standard.id);
    }
  }
  
  // ตรวจจับการเปลี่ยนแปลง hash (เมื่อกดปุ่มกลับ/前进)
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const standard = standards.value.find(s => s.id === hash);
      if (standard) {
        openStandardDetail(standard.id);
      }
    } else if (showStandardDetail.value) {
      closeStandardDetail();
    }
  });
});
</script>

<template>
  <navber />
  
 >

 

  <!-- Main Content -->
  <section class="main-content py-5">
    <div class="container">
      <div class="row mb-5">
        
      </div>
      
      <div class="row">
        <!-- Standards List -->
        <div class="col-12">
          <div class="row g-4">
            <div v-for="standard in standards" :key="standard.id" class="col-md-6">
              <div class="card standard-card h-100 border-0 shadow-sm">
                <img :src="standard.image" class="card-img-top" :alt="standard.title" style="height: 250px; object-fit: cover;" @click="zoomImage(standard.image)">
                <div class="card-body">
                  <h5 class="card-title">{{ standard.title }}</h5>
                  <p class="card-text text-muted">{{ standard.excerpt }}</p>
                </div>
                <div class="card-footer bg-transparent border-0 d-flex justify-content-between align-items-center">
                  <small class="text-muted">{{ standard.date }}</small>
                  <a href="javascript:void(0)" @click="openStandardDetail(standard.id)" class="btn btn-primary btn-sm">ดูรายละเอียด</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Services -->
      
    </div>
  </section>

  <!-- Standard Detail Modal -->
  <div v-if="showStandardDetail" class="standard-detail-overlay">
    <div class="standard-detail-container">
      <div class="standard-detail-content">
        <button class="back-button" @click="closeStandardDetail">
          <i class="fas fa-arrow-left"></i> กลับไปหน้ารายการมาตรฐาน
        </button>
        
        <div v-if="activeStandard" class="standard-detail">
          <div class="standard-header text-center mb-4">
            <h2 class="fw-bold">{{ activeStandard.title }}</h2>
            <p class="text-muted">เผยแพร่เมื่อ: {{ activeStandard.date }}</p>
          </div>
          
          <div class="standard-image mb-4 text-center">
            <img 
              :src="activeStandard.image" 
              :alt="activeStandard.title" 
              class="img-fluid rounded zoomable-image" 
              style="max-height: 300px; cursor: zoom-in;"
              @click="zoomImage(activeStandard.image)"
            >
            <p class="text-muted mt-2 small">คลิกที่ภาพเพื่อขยาย</p>
          </div>
          
          <!-- Tab Navigation -->
          <div class="standard-tabs mb-4">
            <ul class="nav nav-tabs" id="standardTabs" role="tablist">
              <li class="nav-item" v-for="tab in activeStandard.tabs" :key="tab.id">
                <button 
                  class="nav-link" 
                  :class="{ active: activeTab === tab.id }"
                  @click="changeTab(tab.id)"
                  type="button"
                >
                  {{ tab.title }}
                </button>
              </li>
            </ul>
          </div>
          
          <!-- Tab Content -->
          <div class="standard-tab-content">
            <div v-for="tab in activeStandard.tabs" :key="tab.id" v-show="activeTab === tab.id">
              <div class="tab-pane fade" :class="{ 'show active': activeTab === tab.id }">
                <div v-html="tab.content"></div>
              </div>
            </div>
          </div>
          
         
        </div>
      </div>
    </div>
  </div>

  <!-- Image Zoom Modal -->
  <div v-if="zoomedImage" class="image-zoom-overlay" @click="closeZoom">
    <div class="image-zoom-container">
      <button class="zoom-close-button" @click="closeZoom">
        <i class="fas fa-times"></i>
      </button>
      <img :src="zoomedImage" alt="Zoomed Image" class="zoomed-image">
      <div class="image-caption bg-dark text-white p-2 text-center">
        {{ activeStandard ? activeStandard.title : 'ภาพประกอบมาตรฐาน' }}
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
.breadcrumb-section {
  font-size: 0.9rem;
}

.page-header {
  background: linear-gradient(135deg, #2c3e50 0%, #4ca1af 100%);
}

.standard-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.standard-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
}

.card-title {
  color: #2c3e50;
  font-weight: 600;
  min-height: 60px;
}

.card-text {
  min-height: 72px;
}

.btn-primary {
  background-color: #2c3e50;
  border-color: #2c3e50;
}

.btn-primary:hover {
  background-color: #1a252f;
  border-color: #1a252f;
}

/* Standard Detail Overlay */
.standard-detail-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.9);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  overflow-y: auto;
}

.standard-detail-container {
  background: white;
  border-radius: 10px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  color: #333;
}

.standard-detail-content {
  padding: 30px;
  position: relative;
}

.back-button {
  background: #2c3e50;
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
  background: #1a252f;
}

.standard-header {
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 20px;
}

.standard-image img {
  max-width: 100%;
  height: auto;
  object-fit: contain;
}

.zoomable-image {
  transition: transform 0.3s ease;
}

.zoomable-image:hover {
  transform: scale(1.02);
}

/* Tab Styles */
.standard-tabs .nav-tabs {
  border-bottom: 2px solid #dee2e6;
}

.standard-tabs .nav-link {
  color: #495057;
  border: none;
  border-bottom: 3px solid transparent;
  padding: 0.75rem 1.25rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.standard-tabs .nav-link:hover {
  border-color: #adb5bd;
  color: #2c3e50;
}

.standard-tabs .nav-link.active {
  color: #2c3e50;
  border-bottom: 3px solid #2c3e50;
  background-color: transparent;
}

.standard-tab-content {
  line-height: 1.8;
  min-height: 200px;
}

.standard-tab-content h4 {
  color: #2c3e50;
  margin-top: 1.5em;
  margin-bottom: 0.75em;
}

.standard-tab-content ul,
.standard-tab-content ol {
  padding-left: 1.5em;
  margin-bottom: 1em;
}

.standard-tab-content li {
  margin-bottom: 0.5em;
}

.contact-section {
  border-left: 4px solid #2c3e50;
}

/* Image Zoom Styles */
.image-zoom-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.95);
  z-index: 1100;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.image-zoom-container {
  position: relative;
  max-width: 90%;
  max-height: 90%;
}

.zoomed-image {
  max-width: 100%;
  max-height: 80vh;
  object-fit: contain;
  border-radius: 5px;
}

.zoom-close-button {
  position: absolute;
  top: -40px;
  right: 0;
  background: transparent;
  color: white;
  border: none;
  font-size: 24px;
  cursor: pointer;
  z-index: 1200;
}

.image-caption {
  margin-top: 10px;
  border-radius: 3px;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .standard-tabs .nav-link {
    padding: 0.5rem 0.75rem;
    font-size: 0.9rem;
  }
  
  .standard-detail-content {
    padding: 20px;
  }
  
  .image-zoom-container {
    max-width: 95%;
  }
}
</style>