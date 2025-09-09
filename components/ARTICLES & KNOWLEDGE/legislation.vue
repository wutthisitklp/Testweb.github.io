<script setup>
import navber from '@/components/navber.vue';
import { onMounted, ref } from 'vue';

// ข้อมูลบทความ
const articles = ref([
  {
    id: 'gmp-420',
    title: 'GMP 420 หลักเกณฑ์วิธีการผลิตอาหาร',
    excerpt: 'ประกาศกระทรวงสาธารณสุข ฉบับที่ 420 เรื่อง วิธีการผลิต เครื่องมือเครื่องใช้ในการผลิต และการเก็บรักษาอาหาร',
    image: '/src/assets/Presentation JLR QUALITY CO.,LTD   26.06.2025  Rev.02_Page1.jpg',
    date: '10 กุมภาพันธ์ 2564',
    tabs: [
      {
        id: 'intro',
        title: 'บทนำ',
        content: `
          <p>ประกาศกระทรวงสาธารณสุข ฉบับที่ 420 (GMP 420) เรื่อง วิธีการผลิต เครื่องมือเครื่องใช้ในการผลิต และการเก็บรักษาอาหาร 
          ได้มีการประกาศในราชกิจจานุเบกษาเมื่อวันที่ 10 กุมภาพันธ์ 2564</p>
          <p>GMP 420 เป็นแนวทางการตรวจสถานที่ผลิตอาหารตามหลักเกณฑ์วิธีการผลิตที่ดี (Good Manufacturing Practice) 
          ที่บังคับใช้เป็นกฎหมายโดยสำนักงานคณะกรรมการอาหารและยา</p>
          <p class="mt-3 p-3 bg-light rounded border">
            <strong>ข้อมูลจากรูปภาพ:</strong><br>
            กฎหมายด้านอาหารเริ่มบังคับใช้ 13 กรกฎาคม 2564<br>
            GMP 420 คือคู่มือการตรวจสถานที่ผลิตอาหารตามหลักเกณฑ์วิธีการผลิตที่ดีที่บังคับใช้เป็นกฎหมาย<br>
            โดยสำนักงานคณะกรรมการอาหารและยาได้ออกประกาศกระทรวงสาธารณสุข ฉบับที่ 420 (GMP 420)<br>
            เรื่อง วิธีการผลิต เครื่องมือเครื่องใช้ในการผลิต และการเก็บรักษาอาหาร
          </p>
        `
      },
      {
        id: 'scope',
        title: 'ขอบเขตการบังคับใช้',
        content: `
          <h4>สถานที่ผลิตอาหารที่ต้องปฏิบัติตาม GMP 420</h4>
          <ul>
            <li>สถานที่ผลิตอาหารเพื่อจำหน่าย</li>
            <li>สถานที่ผลิตอาหารสำหรับส่งออก</li>
            <li>สถานที่ผลิตอาหารสำหรับนำเข้า</li>
            <li>สถานที่ผลิตอาหารในเครือข่ายอุตสาหกรรมอาหาร</li>
          </ul>
          <p>กฎหมายนี้บังคับใช้กับทุกสถานที่ผลิตอาหารในประเทศไทยไม่ว่าจะเป็นธุรกิจขนาดเล็ก กลาง หรือใหญ่</p>
        `
      },
      {
        id: 'requirements',
        title: 'ข้อกำหนดหลัก',
        content: `
          <h4>ข้อกำหนดสำคัญใน GMP 420</h4>
          <ul>
            <li>การควบคุมสุขลักษณะของสถานที่ผลิต</li>
            <li>การออกแบบและบำรุงรักษาสถานที่ผลิต</li>
            <li>การควบคุมกระบวนการผลิต</li>
            <li>การควบคุมสุขลักษณะส่วนบุคคล</li>
            <li>การบำรุงรักษาและทำความสะอาดอุปกรณ์</li>
            <li>การควบคุมแมลงและสัตว์นำโรค</li>
            <li>การจัดการของเสีย</li>
            <li>การเก็บรักษาและการขนส่ง</li>
          </ul>
        `
      },
      {
        id: 'implementation',
        title: 'การนำไปปฏิบัติ',
        content: `
          <h4>ขั้นตอนการปฏิบัติตาม GMP 420</h4>
          <ol>
            <li>การศึกษาข้อกำหนดของ GMP 420</li>
            <li>การประเมินสถานที่ผลิตปัจจุบัน</li>
            <li>การปรับปรุงสถานที่ผลิตและกระบวนการ</li>
            <li>การฝึกอบรมพนักงาน</li>
            <li>การจัดทำเอกสารและบันทึก</li>
            <li>การตรวจสอบภายใน</li>
            <li>การเตรียมพร้อมสำหรับการตรวจสอบจากภายนอก</li>
          </ol>
        `
      },
      {
        id: 'penalties',
        title: 'บทลงโทษ',
        content: `
          <h4>โทษสำหรับผู้ไม่ปฏิบัติตาม</h4>
          <p>ผู้ใดฝ่าฝืนหรือไม่ปฏิบัติตามประกาศกระทรวงสาธารณสุข ฉบับที่ 420 ต้องระวางโทษดังนี้</p>
          <ul>
            <li>ปรับไม่เกิน 20,000 บาท</li>
            <li>ในกรณีที่การฝ่าฝืนอาจเป็นอันตรายต่อผู้บริโภค อาจมีโทษจำคุกไม่เกิน 2 ปี</li>
            <li>อาจถูกสั่งปิดสถานที่ผลิตชั่วคราวหรือถาวร</li>
          </ul>
        `
      }
    ],
    relatedLink: 'https://logistics.fda.moph.go.th/related-laws/related-laws-food-5'
  },
  {
    id: 'food-act-2522',
    title: 'พระราชบัญญัติอาหาร พ.ศ. 2522',
    excerpt: 'กฎหมายหลักที่ควบคุมการผลิต นำเข้า และจำหน่ายอาหารในประเทศไทย เพื่อให้ผู้บริโภคได้รับประทานอาหารที่ปลอดภัยและได้มาตรฐาน...',
    image: '/images/food-act.jpg',
    date: '15 มีนาคม 2566',
    tabs: [
      {
        id: 'intro',
        title: 'บทนำ',
        content: `<p>พระราชบัญญัติอาหาร พ.ศ. 2522 เป็นกฎหมายหลักที่ควบคุมการผลิต การนำเข้า และการจำหน่ายอาหารในประเทศไทย</p>`
      },
      {
        id: 'details',
        title: 'รายละเอียด',
        content: `<p>เนื้อหารายละเอียดของพระราชบัญญัติอาหาร พ.ศ. 2522</p>`
      }
    ]
  },
  // ... บทความอื่นๆ ที่เหลือ
]);

const activeArticle = ref(null);
const showArticleDetail = ref(false);
const activeTab = ref('intro');
const zoomedImage = ref(null); // สำหรับเก็บ URL ของรูปที่ต้องการซูม

// ฟังก์ชันเปิดรายละเอียดบทความ
const openArticleDetail = (articleId) => {
  const article = articles.value.find(a => a.id === articleId);
  if (article) {
    activeArticle.value = article;
    activeTab.value = article.tabs[0].id; // ตั้งค่าแท็บแรกเป็นค่าเริ่มต้น
    showArticleDetail.value = true;
    // อัพเดท URL โดยไม่ทำให้หน้า reload
    window.history.pushState(null, null, `#${articleId}`);
    // เลื่อนไปด้านบน
    window.scrollTo(0, 0);
  }
};

// ฟังก์ชันปิดรายละเอียดบทความ
const closeArticleDetail = () => {
  showArticleDetail.value = false;
  activeArticle.value = null;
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
    const article = articles.value.find(a => a.id === hash);
    if (article) {
      openArticleDetail(article.id);
    }
  }
  
  // ตรวจจับการเปลี่ยนแปลง hash (เมื่อกดปุ่มกลับ/前进)
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const article = articles.value.find(a => a.id === hash);
      if (article) {
        openArticleDetail(article.id);
      }
    } else if (showArticleDetail.value) {
      closeArticleDetail();
    }
  });
});
</script>

<template>
  <navber />
  
  

  <!-- Main Content -->
  <section class="main-content py-5">
    <div class="container">
      <div class="row">
        <!-- Articles List -->
        <div class="col-12">
          <div class="row g-4">
            <div v-for="article in articles" :key="article.id" class="col-md-6 col-lg-4">
              <div class="card article-card h-100 border-0 shadow-sm">
                <img :src="article.image" class="card-img-top" :alt="article.title" style="height: 200px; object-fit: cover;" @click="zoomImage(article.image)">
                <div class="card-body">
                  <h5 class="card-title">{{ article.title }}</h5>
                  <p class="card-text text-muted">{{ article.excerpt }}</p>
                </div>
                <div class="card-footer bg-transparent border-0 d-flex justify-content-between align-items-center">
                  <small class="text-muted">{{ article.date }}</small>
                  <a href="javascript:void(0)" @click="openArticleDetail(article.id)" class="btn btn-primary btn-sm">อ่านเพิ่มเติม</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Article Detail Modal -->
  <div v-if="showArticleDetail" class="article-detail-overlay">
    <div class="article-detail-container">
      <div class="article-detail-content">
        <button class="back-button" @click="closeArticleDetail">
          <i class="fas fa-arrow-left"></i> กลับไปหน้ารายการบทความ
        </button>
        
        <div v-if="activeArticle" class="article-detail">
          <div class="article-header text-center mb-4">
            <h2 class="fw-bold">{{ activeArticle.title }}</h2>
            <p class="text-muted">เผยแพร่เมื่อ: {{ activeArticle.date }}</p>
          </div>
          
          <div class="article-image mb-4 text-center">
            <img 
              :src="activeArticle.image" 
              :alt="activeArticle.title" 
              class="img-fluid rounded zoomable-image" 
              style="max-height: 300px; cursor: zoom-in;"
              @click="zoomImage(activeArticle.image)"
            >
            <p class="text-muted mt-2 small">คลิกที่ภาพเพื่อขยาย</p>
          </div>
          
          <!-- Tab Navigation -->
          <div class="article-tabs mb-4">
            <ul class="nav nav-tabs" id="articleTabs" role="tablist">
              <li class="nav-item" v-for="tab in activeArticle.tabs" :key="tab.id">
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
          <div class="article-tab-content">
            <div v-for="tab in activeArticle.tabs" :key="tab.id" v-show="activeTab === tab.id">
              <div class="tab-pane fade" :class="{ 'show active': activeTab === tab.id }">
                <div v-html="tab.content"></div>
              </div>
            </div>
          </div>
          
          <!-- Related Link -->
          <div class="article-related-link mt-4 pt-3 border-top" v-if="activeArticle.relatedLink">
            <h5>ลิงก์ที่เกี่ยวข้อง</h5>
            <a :href="activeArticle.relatedLink" target="_blank" class="btn btn-outline-primary btn-sm">
              <i class="fas fa-external-link-alt me-1"></i> ดูข้อมูลเพิ่มเติม
            </a>
          </div>
          
          <div class="article-share mt-5 pt-4 border-top">
            <h5>แบ่งปันบทความนี้</h5>
            <div class="share-buttons d-flex gap-2 mt-2">
              <a href="#" class="btn btn-outline-primary btn-sm"><i class="fab fa-facebook me-1"></i> Facebook</a>
              <a href="#" class="btn btn-outline-info btn-sm"><i class="fab fa-twitter me-1"></i> Twitter</a>
              <a href="#" class="btn btn-outline-danger btn-sm"><i class="fab fa-line me-1"></i> Line</a>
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
        กฎหมายด้านอาหาร - GMP 420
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

.article-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.article-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
}

.card-title {
  color: #2c3e50;
  font-weight: 600;
  min-height: 48px;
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

/* Article Detail Overlay */
.article-detail-overlay {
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

.article-detail-container {
  background: white;
  border-radius: 10px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  color: #333;
}

.article-detail-content {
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

.article-header {
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 20px;
}

.article-image img {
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
.article-tabs .nav-tabs {
  border-bottom: 2px solid #dee2e6;
}

.article-tabs .nav-link {
  color: #495057;
  border: none;
  border-bottom: 3px solid transparent;
  padding: 0.75rem 1.25rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.article-tabs .nav-link:hover {
  border-color: #adb5bd;
  color: #2c3e50;
}

.article-tabs .nav-link.active {
  color: #2c3e50;
  border-bottom: 3px solid #2c3e50;
  background-color: transparent;
}

.article-tab-content {
  line-height: 1.8;
  min-height: 200px;
}

.article-tab-content h4 {
  color: #2c3e50;
  margin-top: 1.5em;
  margin-bottom: 0.75em;
}

.article-tab-content ul,
.article-tab-content ol {
  padding-left: 1.5em;
  margin-bottom: 1em;
}

.article-tab-content li {
  margin-bottom: 0.5em;
}

.article-related-link h5 {
  color: #2c3e50;
}

.article-share h5 {
  color: #2c3e50;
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
  .article-tabs .nav-link {
    padding: 0.5rem 0.75rem;
    font-size: 0.9rem;
  }
  
  .article-detail-content {
    padding: 20px;
  }
  
  .image-zoom-container {
    max-width: 95%;
  }
}
</style>