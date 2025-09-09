<script setup>
import navber from '@/components/navber.vue';
import { onMounted, ref } from 'vue';

// ข้อมูลบทความ (เฉพาะระบบมาตรฐานความปลอดภัยอาหาร)
const articles = ref([
  {
    id: 'haccp',
    title: 'ระบบ HACCP สำหรับอุตสาหกรรมอาหาร',
    excerpt: 'ระบบการวิเคราะห์อันตรายและจุดวิกฤตที่ต้องควบคุมในการผลิตอาหาร (Hazard Analysis and Critical Control Point System)',
    image: '/src/assets/Presentation JLR QUALITY CO.,LTD   26.06.2025  Rev.02_Page3.jpg',
    date: '15 มีนาคม 2566',
    tabs: [
      {
        id: 'intro',
        title: 'บทนำ',
        content: `
          <p>HACCP (Hazard Analysis and Critical Control Point System) เป็นระบบการจัดการเพื่อความปลอดภัยของอาหาร 
          โดยใช้การควบคุมครอบคลุมจุดวิกฤตที่ต้องควบคุม (CCP) ของการผลิต</p>
          <p class="mt-3 p-3 bg-light rounded border">
            <strong>ข้อมูลจากรูปภาพ:</strong><br>
            ระบบ HACCP คือระบบการวิเคราะห์อันตรายและจุดวิกฤตที่ต้องควบคุมในการผลิตอาหาร<br>
            เป็นระบบการจัดการเพื่อความปลอดภัยของอาหาร โดยใช้การควบคุมครอบคลุมจุดวิกฤตที่ต้องควบคุม (CCP) ของการผลิต<br>
            ระบบนี้สามารถนำไปปฏิบัติได้ตลอดห่วงโซ่อาหาร ตั้งแต่ผู้ผลิตเบื้องต้น (Primary Producer) จนถึงผู้บริโภคขั้นสุดท้าย<br>
            เพื่อสร้างความมั่นใจในความปลอดภัยของผลิตภัณฑ์และลดการกีดกันทางการค้าของประเทศนำเข้า
          </p>
        `
      },
      {
        id: 'principles',
        title: 'หลักการของ HACCP',
        content: `
          <h4>หลักการพื้นฐานของระบบ HACCP</h4>
          <ol>
            <li>การวิเคราะห์อันตราย (Hazard Analysis)</li>
            <li>การกำหนดจุดวิกฤตที่ต้องควบคุม (Critical Control Points - CCPs)</li>
            <li>การกำหนดค่าวิกฤต (Critical Limits)</li>
            <li>การติดตามตรวจสอบ (Monitoring Procedures)</li>
            <li>การดำเนินการแก้ไข (Corrective Actions)</li>
            <li>การทวนสอบ (Verification Procedures)</li>
            <li>การจัดทำบันทึก (Record-Keeping)</li>
          </ol>
          <p>ระบบ HACCP ยึดหลักเกณฑ์ตามโครงการมาตรฐานอาหารระหว่างประเทศ (Codex) ซึ่งสามารถป้องกันอันตรายหรือสิ่งปนเปื้อนทางชีวภาพ เคมี และกายภาพของอาหารได้อย่างมีประสิทธิภาพ</p>
        `
      },
      {
        id: 'benefits',
        title: 'ประโยชน์ของ HACCP',
        content: `
          <h4>ประโยชน์ของการนำระบบ HACCP ไปใช้</h4>
          <ul>
            <li>เพิ่มความปลอดภัยของผลิตภัณฑ์อาหาร</li>
            <li>ลดความเสี่ยงจากการปนเปื้อนและอันตรายในอาหาร</li>
            <li>เพิ่มความน่าเชื่อถือและความมั่นใจให้กับผู้บริโภค</li>
            <li>เป็นไปตามข้อกำหนดกฎหมายและมาตรฐานสากล</li>
            <li>ลดต้นทุนจากการสูญเสียผลิตภัณฑ์และเรียกคืนสินค้า</li>
            <li>เพิ่มขีดความสามารถในการแข่งขันในตลาดโลก</li>
          </ul>
        `
      }
    ]
  },
  {
    id: 'iso-22000',
    title: 'ระบบการจัดการความปลอดภัยอาหาร ISO 22000',
    excerpt: 'มาตรฐานระบบการจัดการด้านความปลอดภัยอาหาร ISO 22000:2018 สำหรับองค์กรในห่วงโซ่อาหาร',
    image: '/src/assets/Presentation JLR QUALITY CO.,LTD   26.06.2025  Rev.02_Page4.jpg',
    date: '20 เมษายน 2566',
    tabs: [
      {
        id: 'intro',
        title: 'บทนำ',
        content: `
          <p>ISO 22000 คือระบบการจัดการด้านความปลอดภัยอาหาร (Food Safety Management System) 
          ปัจจุบันที่ใช้งานกันอยู่เป็นเวอร์ชั่น ISO 22000:2018</p>
          <p class="mt-3 p-3 bg-light rounded border">
            <strong>ข้อมูลจากรูปภาพ:</strong><br>
            ISO 22000 คือระบบการจัดการด้านความปลอดภัยอาหาร (Food Safety Management System)<br>
            ปัจจุบันที่ใช้งานกันอยู่เป็นเวอร์ชั่น ISO 22000:2018<br>
            เป็นระบบที่กล่าวถึงการบริหารจัดการด้านความปลอดภัยอาหารในองค์กร<br>
            โดยให้มีการจัดการสภาพแวดล้อมการผลิตและควบคุมการผลิตให้มีความปลอดภัยต่อการบริโภค<br>
            จากอันตรายในอาหาร (อันตรายทางชีวภาพ อันตรายทางเคมี อันตรายทางกายภาพ)<br>
            ตลอดห่วงโซ่อาหาร มีการบริหารจัดการเชิงกระบวนการตามหลักการ PDCA (Plan-Do-Check-Action)
          </p>
        `
      },
      {
        id: 'requirements',
        title: 'ข้อกำหนด',
        content: `
          <h4>ข้อกำหนดสำคัญของ ISO 22000:2018</h4>
          <ul>
            <li>การบริหารจัดการเชิงกระบวนการตามหลักการ PDCA</li>
            <li>การจัดการสภาพแวดล้อมให้ถูกสุขลักษณะตามโปรแกรมพื้นฐาน (PRPs)</li>
            <li>การควบคุมกระบวนการผลิตอาหารให้ปลอดภัยจากอันตรายตามหลักการของ HACCP</li>
            <li>การประชุมทบทวนฝ่ายบริหาร</li>
            <li>การบริหารวัตถุประสงค์ (KPI)</li>
            <li>การจัดการสถานการณ์ฉุกเฉิน</li>
            <li>การปรับปรุงอย่างต่อเนื่อง</li>
          </ul>
        `
      },
      {
        id: 'implementation',
        title: 'การนำไปปฏิบัติ',
        content: `
          <h4>ขั้นตอนการนำ ISO 22000 ไปปฏิบัติ</h4>
          <ol>
            <li>การวิเคราะห์บริบทขององค์กรและความคาดหวังของลูกค้า</li>
            <li>การกำหนดนโยบายและวัตถุประสงค์ด้านความปลอดภัยอาหาร</li>
            <li>การวางแผนและการออกแบบระบบ</li>
            <li>การดำเนินการตามแผนและโปรแกรมพื้นฐาน (PRPs)</li>
            <li>การประเมินอันตรายและการกำหนดแผน HACCP</li>
            <li>การตรวจสอบและติดตามผล</li>
            <li>การทบทวนและการปรับปรุงระบบ</li>
          </ol>
        `
      }
    ]
  },
  {
    id: 'fssc-22000',
    title: 'มาตรฐาน FSSC 22000 สำหรับอุตสาหกรรมอาหาร',
    excerpt: 'มาตรฐานการตรวจสอบความปลอดภัยและความสะอาดของอาหาร FSSC 22000',
    image: '/src/assets/Presentation JLR QUALITY CO.,LTD   26.06.2025  Rev.02_Page5.jpg',
    date: '5 พฤษภาคม 2566',
    tabs: [
      {
        id: 'intro',
        title: 'บทนำ',
        content: `
          <p>FSSC 22000 เป็นมาตรฐานการตรวจสอบความปลอดภัยและความสะอาดของอาหารที่มีการพัฒนาขึ้นสำหรับการตรวจสอบและรับรองระบบการจัดการความปลอดภัยของอาหารขององค์กรในห่วงโซ่อุปทานอาหาร</p>
          <p class="mt-3 p-3 bg-light rounded border">
            <strong>ข้อมูลจากรูปภาพ:</strong><br>
            FSSC 22000 เป็นมาตรฐานการตรวจสอบความปลอดภัยและความสะอาดของอาหาร<br>
            ที่มีการพัฒนาขึ้นสำหรับการตรวจสอบและรับรองระบบการจัดการความปลอดภัยของอาหารขององค์กร<br>
            ในห่วงโซ่อุปทานอาหาร การได้รับการรับรองสามารถยืนยันว่าระบบการจัดการขององค์กร<br>
            เป็นไปตามข้อกำหนดของมาตรฐาน
          </p>
        `
      },
      {
        id: 'framework',
        title: 'กรอบมาตรฐาน',
        content: `
          <h4>กรอบมาตรฐาน FSSC 22000</h4>
          <p>มาตรฐานรับรอง FSSC 22000 อยู่บนพื้นฐานของการรวมกันมาตรฐานที่เกี่ยวข้อง ได้แก่:</p>
          
          <h5>ISO 22000 : 2018</h5>
          <p>ISO 22000 ให้กรอบการทำงานร่วมกันในห่วงโซ่อุปทานทั้งหมด เพื่อจัดการข้อกำหนด การสื่อสารภายในและภายนอก และปรับปรุงระบบอย่างต่อเนื่อง</p>
          
          <h5>ISO/TS 22002-X (PRPs)</h5>
          <p>โปรแกรมข้อกำหนดเบื้องต้นเฉพาะภาคส่วน (มาตรฐาน ISO/TS/BSI PAS)</p>
          
          <h5>FSSC 22000 Requirements</h5>
          <p>FSSC 22000 เพิ่มข้อกำหนดเฉพาะเพื่อให้มั่นใจถึงความสอดคล้อง ความสมบูรณ์ และเพื่อให้การกำกับดูแลและการจัดการโครงสร้าง</p>
          
          <h5>Bos Decision List</h5>
          <p>มติที่ประชุมของ FSSC อยู่ใน website</p>
        `
      },
      {
        id: 'benefits',
        title: 'ประโยชน์',
        content: `
          <h4>ประโยชน์ของการได้รับการรับรอง FSSC 22000</h4>
          <ul>
            <li>สร้างความมั่นใจให้กับลูกค้าและผู้บริโภค</li>
            <li>เพิ่มขีดความสามารถในการแข่งขันในตลาดโลก</li>
            <li>ลดความเสี่ยงด้านความปลอดภัยอาหาร</li>
            <li>เป็นไปตามข้อกำหนดกฎหมายและระเบียบข้อบังคับ</li>
            <li>ปรับปรุงกระบวนการทำงานและลดต้นทุน</li>
            <li>ส่งเสริมวัฒนธรรมความปลอดภัยอาหารในองค์กร</li>
          </ul>
        `
      }
    ]
  },
  {
    id: 'brcgs',
    title: 'มาตรฐาน BRCGS สำหรับความปลอดภัยอาหาร',
    excerpt: 'มาตรฐานสากลเพื่อความปลอดภัยด้านอาหาร BRCGS ที่พัฒนาโดยผู้ค้าปลีกและซัพพลายเออร์ในสหราชอาณาจักร',
    image: '/src/assets/Presentation JLR QUALITY CO.,LTD   26.06.2025  Rev.02_Page6.jpg',
    date: '25 พฤษภาคม 2566',
    tabs: [
      {
        id: 'intro',
        title: 'บทนำ',
        content: `
          <p>BRCGS เป็นมาตรฐานสากลเพื่อความปลอดภัยด้านอาหารที่ได้รับการพัฒนาโดยผู้ค้าปลีกและซัพพลายเออร์ในสหราชอาณาจักร</p>
          <p class="mt-3 p-3 bg-light rounded border">
            <strong>ข้อมูลจากรูปภาพ:</strong><br>
            BRCGS เป็นมาตรฐานสากลเพื่อความปลอดภัยด้านอาหารที่ได้รับการพัฒนาโดยผู้ค้าปลีกและซัพพลายเออร์ในสหราชอาณาจักร<br>
            เนื้อหาข้อกำหนดได้มีการรวบรวมมาตรฐานการจัดการอาหารที่มีหลากหลาย มีความชัดเจน<br>
            ส่งเสริมการปฏิบัติตามกฎระเบียบสำหรับธุรกิจอาหารทั้งขนาดใหญ่และขนาดเล็ก
          </p>
        `
      },
      {
        id: 'requirements',
        title: 'ข้อกำหนด',
        content: `
          <h4>ข้อกำหนดสำคัญของมาตรฐาน BRCGS</h4>
          <p>มาตรฐานนี้สร้างขึ้นตามข้อกำหนดสำคัญ 9 ประการ ได้แก่:</p>
          <ol>
            <li>ความมุ่งมั่นผู้บริหารอาวุโส (Senior management commitment)</li>
            <li>แผนความปลอดภัยในอาหาร – HACCP (The food safety plan – HACCP)</li>
            <li>ระบบการจัดการคุณภาพและความปลอดภัยอาหาร (Food safety and quality management system)</li>
            <li>มาตรฐานโรงงาน (Site standards)</li>
            <li>การควบคุมผลิตภัณฑ์ (Product control)</li>
            <li>การควบคุมกระบวนการ (Process control)</li>
            <li>พนักงาน (Personnel)</li>
            <li>ความเสี่ยงของพื้นที่การผลิต High-risk, high-care and ambient high-care</li>
            <li>ข้อกำหนดสำหรับผลิตภัณฑ์ซื้อขาย (Requirements for traded products)</li>
          </ol>
        `
      },
      {
        id: 'implementation',
        title: 'การนำไปปฏิบัติ',
        content: `
          <h4>ขั้นตอนการนำมาตรฐาน BRCGS ไปปฏิบัติ</h4>
          <ol>
            <li>การประเมินความพร้อมขององค์กร</li>
            <li>การพัฒนาระบบเอกสารตามข้อกำหนด</li>
            <li>การฝึกอบรมบุคลากร</li>
            <li>การดำเนินการตามแผนและโปรแกรม</li>
            <li>การตรวจสอบภายใน</li>
            <li>การทบทวนโดยการบริหาร</li>
            <li>การเตรียมพร้อมสำหรับการตรวจสอบรับรอง</li>
            <li>การตรวจสอบรับรองโดยหน่วยรับรอง</li>
          </ol>
        `
      }
    ]
  },
  {
    id: 'ghp',
    title: 'หลักเกณฑ์วิธีการผลิตที่ดี (GHP)',
    excerpt: 'หลักเกณฑ์วิธีการผลิตที่ดีสำหรับอาหาร (Good Hygiene Practice)',
    image: '/src/assets/Presentation JLR QUALITY CO.,LTD   26.06.2025  Rev.02_Page2.jpg',
    date: '30 พฤษภาคม 2566',
    tabs: [
      {
        id: 'intro',
        title: 'บทนำ',
        content: `
          <p>หลักเกณฑ์วิธีการผลิตที่ดีสำหรับอาหาร (GHP - Good Hygiene Practice) เป็นพื้นฐานสำคัญสำหรับระบบความปลอดภัยอาหารทั้งหมด</p>
          <p class="mt-3 p-3 bg-light rounded border">
            <strong>ข้อมูลจากรูปภาพ:</strong><br>
            หลักเกณฑ์วิธีการผลิตที่ดี (GHP) ประกอบด้วย:<br>
            8 การผลิตขั้นต้น (Primary Production)<br>
            9 สถานประกอบการ: ออกแบบสิ่งอำนวยความสะดวก และอุปกรณ์<br>
            10 การฝึกอบรม และความสามารถ<br>
            11 การบำรุงรักษาสสถานประกอบการ การทำความสะอาดและการสุขาภิบาล และการควบคุมสัตว์พาหะนำเชื้อ<br>
            12 สุขลักษณะส่วนบุคคล<br>
            13 การควบคุมการปฏิบัติงาน<br>
            14 ข้อมูลเกี่ยวกับผลิตภัณฑ์และการสร้างความเข้าใจให้ผู้บริโภค<br>
            15 การขนส่ง
          </p>
        `
      },
      {
        id: 'principles',
        title: 'หลักการสำคัญ',
        content: `
          <h4>หลักการสำคัญของ GHP</h4>
          <ol>
            <li>การผลิตขั้นต้น (Primary Production) - การควบคุมแหล่งที่มาและคุณภาพของวัตถุดิบ</li>
            <li>การออกแบบสถานที่ผลิตและอุปกรณ์ - การออกแบบที่เอื้อต่อการทำความสะอาดและป้องกันการปนเปื้อน</li>
            <li>การฝึกอบรมและความสามารถ - การพัฒนาศักยภาพของบุคลากร</li>
            <li>การบำรุงรักษาและการทำความสะอาด - การจัดการสุขาภิบาลและควบคุมสัตว์พาหะ</li>
            <li>สุขลักษณะส่วนบุคคล - มาตรการควบคุมสุขอนามัยของผู้ปฏิบัติงาน</li>
            <li>การควบคุมการปฏิบัติงาน - กระบวนการทำงานที่ถูกต้องและสม่ำเสมอ</li>
            <li>ข้อมูลผลิตภัณฑ์และผู้บริโภค - การสื่อสารข้อมูลที่ถูกต้องและเพียงพอ</li>
            <li>การขนส่ง - การควบคุมสภาพการขนส่งเพื่อรักษาความปลอดภัยของอาหาร</li>
          </ol>
        `
      },
      {
        id: 'importance',
        title: 'ความสำคัญ',
        content: `
          <h4>ความสำคัญของ GHP ในอุตสาหกรรมอาหาร</h4>
          <ul>
            <li>เป็นพื้นฐานของระบบความปลอดภัยอาหารทั้งหมด</li>
            <li>ช่วยป้องกันการปนเปื้อนในอาหาร</li>
            <li>สร้างความมั่นใจให้กับผู้บริโภค</li>
            <li>เป็นข้อกำหนดเบื้องต้นสำหรับการ implement ระบบ HACCP</li>
            <li>ช่วยให้เป็นไปตามข้อกำหนดกฎหมาย</li>
            <li>ส่งเสริมภาพลักษณ์และความน่าเชื่อถือขององค์กร</li>
          </ul>
        `
      }
    ]
  }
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
  
  <!-- Breadcrumb Section -->
  <section class="breadcrumb-section py-3 bg-light">
    <div class="container">
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb mb-0">
          <li class="breadcrumb-item"><a href="#" class="text-decoration-none">หน้าหลัก</a></li>
          <li class="breadcrumb-item"><a href="#" class="text-decoration-none">บทความ</a></li>
          <li class="breadcrumb-item active" aria-current="page">มาตรฐานความปลอดภัยอาหาร</li>
        </ol>
      </nav>
    </div>
  </section>

  <!-- Page Header -->
  <section class="page-header py-4 bg-primary text-white">
    <div class="container text-center">
      <h1 class="fw-bold">มาตรฐานความปลอดภัยอาหาร</h1>
      <p class="lead mb-0">ความรู้เกี่ยวกับมาตรฐานและระบบการจัดการความปลอดภัยอาหารสำหรับอุตสาหกรรมอาหาร</p>
    </div>
  </section>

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
        {{ activeArticle ? activeArticle.title : 'ภาพประกอบบทความ' }}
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