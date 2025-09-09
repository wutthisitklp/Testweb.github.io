<script setup>
import navber from '@/components/navber.vue';
import { ref } from 'vue';

// นำเข้าไฟล์รูปภาพจาก assets
import foodTrainingImage from '@/assets/13.jpg';
import trainingImage from '@/assets/16.jpg';
import isoTrainingImage from '@/assets/4.jpg';
import foodSafetyTrainingImage from '@/assets/5.jpg';
import qualityTrainingImage from '@/assets/6.jpg';
import unitedTrainingImage from '@/assets/อบรม บริษัทยูไนเต็ด.jpg';

const references = ref([
  {
    title: "อบรม บริษัทยูไนเต็ด",
    description: "การฝึกอบรมพนักงานเพื่อพัฒนาทักษะและความรู้ในการทำงาน",
    image: unitedTrainingImage, // ใช้การ import แทน path โดยตรง
    year: "2023",
    category: "การฝึกอบรม"
  },
  {
    title: "",
    description: "",
    image: trainingImage,
    year: "2023",
    category: ""
  },
  {
    title: "",
    description: "",
    image: foodSafetyTrainingImage,
    year: "2022",
    category: ""
  },
  {
    title: "",
    description: "",
    image: qualityTrainingImage,
    year: "2022",
    category: "",
  },
  {
    title: "",
    description: "",
    image: isoTrainingImage,
    year: "2021",
    category: ""
  },
  {
    title: "",
    description: "",
    image: foodTrainingImage,
    year: "2021",
    category: ""
  }
]);

// ฟังก์ชันจัดการการอัปโหลดรูปภาพ
const handleImageUpload = (event, index) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      references.value[index].image = e.target.result;
    };
    reader.readAsDataURL(file);
  }
};
</script>

<template>
  <navber />
  <div class="container">
    
    <!-- Filter Section -->
  
      
  
    
    <div class="reference-grid">
      <!-- Repeat this card for each reference -->
      <div class="reference-card" v-for="(ref, index) in references" :key="index">
        <div class="reference-image">
          <img :src="ref.image" :alt="ref.title">
          <div class="image-overlay">
            <div class="image-upload-controls">
              <label :for="'upload-' + index" class="upload-btn">
                เปลี่ยนรูป
                <input 
                  type="file" 
                  :id="'upload-' + index" 
                  accept="image/*" 
                  @change="handleImageUpload($event, index)"
                  style="display: none;"
                >
              </label>
            </div>
          </div>
        </div>
        <div class="reference-content">
          <h3>{{ ref.title }}</h3>
          <p>{{ ref.description }}</p>
          <div class="reference-meta">
            <span class="year">{{ ref.year }}</span>
            <span class="category">{{ ref.category }}</span>
          </div>
        </div>
      </div>
    </div>
    
    
   
  </div>
</template>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.breadcrumb {
  padding: 15px 0;
  color: #666;
  font-size: 0.9rem;
}

.breadcrumb span {
  color: #1a365d;
  cursor: pointer;
}

.breadcrumb span:last-child {
  color: #888;
}

.page-header {
  text-align: center;
  margin: 30px 0 40px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eaeaea;
}

.page-header h1 {
  font-size: 2.5rem;
  color: #1a365d;
  margin-bottom: 15px;
  font-weight: 700;
}

.page-header p {
  font-size: 1.1rem;
  color: #666;
  max-width: 800px;
  margin: 0 auto;
}

.filter-section {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 40px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-group label {
  font-weight: 500;
  color: #333;
}

.filter-group select {
  padding: 8px 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background-color: white;
}

.reference-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  margin: 40px 0;
}

.reference-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
}

.reference-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
}

.reference-image {
  height: 220px;
  overflow: hidden;
  position: relative;
}

.reference-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.reference-card:hover .reference-image img {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.reference-card:hover .image-overlay {
  opacity: 1;
}

.upload-btn {
  background: #1a365d;
  color: white;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.3s ease;
}

.upload-btn:hover {
  background: #2c5282;
}

.reference-content {
  padding: 25px;
}

.reference-content h3 {
  font-size: 1.4rem;
  color: #1a365d;
  margin-bottom: 15px;
  font-weight: 600;
}

.reference-content p {
  color: #666;
  margin-bottom: 20px;
  font-size: 0.95rem;
  line-height: 1.6;
}

.reference-meta {
  display: flex;
  justify-content: space-between;
  color: #888;
  font-size: 0.9rem;
  border-top: 1px solid #f0f0f0;
  padding-top: 15px;
  margin-top: 15px;
}

.reference-meta .year {
  background: #f1f5f9;
  padding: 5px 12px;
  border-radius: 20px;
  color: #1a365d;
  font-weight: 500;
}

.reference-meta .category {
  color: #1a365d;
  font-weight: 500;
}

.pagination {
  display: flex;
  justify-content: center;
  margin: 50px 0 30px;
  gap: 10px;
}

.page-link {
  display: inline-block;
  padding: 10px 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
  color: #1a365d;
  text-decoration: none;
  transition: all 0.3s ease;
}

.page-link:hover, .page-link.active {
  background: #1a365d;
  color: white;
  border-color: #1a365d;
}

.page-link.next {
  padding: 10px 20px;
}

@media (max-width: 768px) {
  .reference-grid {
    grid-template-columns: 1fr;
  }
  
  .page-header h1 {
    font-size: 2rem;
  }
  
  .filter-section {
    flex-direction: column;
    gap: 15px;
  }
  
  .reference-image {
    height: 200px;
  }
}
</style>