<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-white border-0 shadow-sm">
    <div class="container">
      <RouterLink class="navbar-brand fw-bold" to="/">
        <img src="/src/assets/logo1-Photoroom.png" alt="Company Logo" height="40">
      </RouterLink>
      
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <RouterLink class="nav-link" to="/">HOME</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/about">ABOUT US</RouterLink>
          </li>
          
          <!-- Services Dropdown -->
          <li class="nav-item dropdown" @mouseenter="showDropdown($event)" @mouseleave="hideDropdown($event)">
            <RouterLink class="nav-link dropdown" to="/services" href="#" role="button">
              OUR SERVICES
            </RouterLink>
            <ul class="dropdown-menu">
              <li class="dropdown-submenu" @mouseenter="showSubmenu($event)" @mouseleave="hideSubmenu($event)">
                <RouterLink class=" nav-link dropdown-item dropdown-toggle" to="/Consulting" href="#">
                  <span class="menu-icon"></span> CONSULTING
                </RouterLink>
                <ul class="dropdown-menu">
                  <li>
                    <RouterLink class="dropdown-item" to="/international">
                      <span class="submenu-icon"></span> International Standard Organization
                    </RouterLink>
                  </li>
                  <li>
                    <RouterLink class="dropdown-item" to="/food-safety">
                      <span class="submenu-icon"></span> Food Safety and Quality Management
                    </RouterLink>
                  </li>
                </ul>
              </li>
              <li class="dropdown-submenu" @mouseenter="showSubmenu($event)" @mouseleave="hideSubmenu($event)">
                <RouterLink class=" nav-link dropdown-item dropdown-toggle" to="/Training" href="#">
                  <span class="menu-icon"></span> TRAINING
                </RouterLink>
                <ul class="dropdown-menu">
                  <li>
                    <RouterLink class="dropdown-item" to="/isotraining">
                      <span class="submenu-icon"></span> ISO Training
                    </RouterLink>
                  </li>
                  <li>
                    <RouterLink class="dropdown-item" to="/foodtraining">
                      <span class="submenu-icon"></span> Food Safety Training
                    </RouterLink>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          
          <!-- Articles & Knowledge Dropdown -->
          <li class="nav-item dropdown" @mouseenter="showDropdown($event)" @mouseleave="hideDropdown($event)">
            <RouterLink class="nav-link dropdown" to="/articles" href="#" role="button">
              ARTICLES & KNOWLEDGE
            </RouterLink>
            <ul class="dropdown-menu">
              <li class="dropdown-submenu" @mouseenter="showSubmenu($event)" @mouseleave="hideSubmenu($event)">
                <RouterLink class=" nav-link dropdown-item dropdown-toggle"  to="/law" href="#">
                  <span class="menu-icon"></span> LAW
                </RouterLink>
                <ul class="dropdown-menu">
                  <li><RouterLink class="dropdown-item" to="/foodlaw">Food Law</RouterLink></li>
                  <li><RouterLink class="dropdown-item" to="/legislation">Update new legislation</RouterLink></li>
                </ul>
              </li>
            </ul>
          </li>
          
          <!-- Our Reference Dropdown -->
          <li class="nav-item dropdown" @mouseenter="showDropdown($event)" @mouseleave="hideDropdown($event)">
            <RouterLink class="nav-link dropdown" to="" href="#" role="button">
              OUR REFERENCE
            </RouterLink>
            <ul class="dropdown-menu">
              <li><RouterLink class="dropdown-item" to="/consultingour">Consulting</RouterLink></li>
              <li><RouterLink class="dropdown-item" to="/trainingour">Training</RouterLink></li>
            </ul>
          </li>
          
          <li class="nav-item">
            <RouterLink class="nav-link" to="/contact">CONTACT US</RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  methods: {
    showDropdown(event) {
      const dropdown = event.currentTarget;
      const menu = dropdown.querySelector('.dropdown-menu');
      if (menu) {
        menu.style.display = 'block';
        setTimeout(() => {
          menu.style.opacity = '1';
          menu.style.transform = 'translateY(0)';
        }, 10);
      }
    },
    hideDropdown(event) {
      const dropdown = event.currentTarget;
      const menu = dropdown.querySelector('.dropdown-menu');
      if (menu) {
        menu.style.opacity = '0';
        menu.style.transform = 'translateY(10px)';
        setTimeout(() => {
          menu.style.display = 'none';
        }, 300);
      }
    },
    showSubmenu(event) {
      const submenu = event.currentTarget;
      const menu = submenu.querySelector('.dropdown-menu');
      if (menu) {
        menu.style.display = 'block';
        setTimeout(() => {
          menu.style.opacity = '1';
          menu.style.transform = 'translateY(0)';
        }, 10);
      }
    },
    hideSubmenu(event) {
      const submenu = event.currentTarget;
      const menu = submenu.querySelector('.dropdown-menu');
      if (menu) {
        menu.style.opacity = '0';
        menu.style.transform = 'translateY(10px)';
        setTimeout(() => {
          menu.style.display = 'none';
        }, 300);
      }
    }
  }
};
</script>

<style scoped>
.custom-navbar {
  min-height: 80px; /* เพิ่มความสูงของ Navbar */
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
  background-color: white;
  padding: 0.5rem 0;
}

.navbar-brand img {
  height: 60px; /* ปรับขนาดโลโก้ให้ใหญ่ขึ้น */
}

.nav-link {
  font-weight: 600;
  padding: 1rem 1.5rem; /* เพิ่ม padding */
  color: #333 !important;
  transition: all 0.3s ease;
  border-radius: 6px;
  margin: 0 4px; /* เพิ่มระยะห่าง */
  font-size: 1rem; /* ปรับขนาดฟอนต์ใหญ่ขึ้น */
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.nav-link:hover,
.nav-link:focus {
  background-color: #3498db;
  color: white !important;
}

.dropdown-item:hover,
.dropdown-item:focus {
  background-color: #2980b9;
  color: white !important;
}
/* Dropdown Styles */
.dropdown-menu {
  display: none;
  margin-top: 0;
  border: none;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  padding: 0.5rem 0;
  min-width: 220px;
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.3s ease;
  background-color: #f8f9fa; /* สีพื้นหลัง dropdown */
}

.dropdown-item {
  padding: 0.6rem 1.5rem;
  transition: all 0.25s ease;
  color: #444 !important;
  font-weight: 500;
  display: flex;
  align-items: center;
}

.dropdown-item:hover,
.dropdown-item:focus {
   background-color: #3498db;
  color: white !important;
  transform: translateX(5px);
}

.menu-icon {
  margin-right: 10px;
  font-size: 1rem;
}

.submenu-icon {
  margin-right: 8px;
  font-size: 0.9rem;
}

/* สไตล์สำหรับ Nested Dropdown */
.dropdown-submenu > .dropdown-menu {
  background-color: #e9ecef; /* สีพื้นหลัง nested dropdown */
}

.dropdown-submenu > .dropdown-item:hover {
  background-color: #2980b9; /* สีเมื่อ hover ที่ nested dropdown */
}

.dropdown-submenu > .dropdown-menu {
  top: 0;
  left: 100%;
  margin-top: -8px;
  margin-left: 0;
  display: none;
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.3s ease;
}

/* Mobile Styles */
@media (max-width: 991.98px) {
  .navbar-nav {
    padding: 1rem 0;
  }
  
  .nav-link {
    padding: 0.75rem 1.5rem;
    margin: 2px 0;
  }
    .custom-navbar {
    min-height: 70px; /* ความสูงบน mobile */
  }
  
  .navbar-brand img {
    height: 40px; /* ขนาดโลโก้บน mobile */
  }
  
  .nav-link {
    padding: 0.8rem 1.5rem;
    font-size: 0.95rem;
  }
  
  .dropdown-menu {
    box-shadow: none;
    border-radius: 0;
  }
  
  .dropdown-submenu > .dropdown-menu {
    position: static;
    margin-left: 1rem;
    margin-top: 0.25rem;
    border-left: 2px solid rgba(0,0,0,0.1);
  }
  
  
  
  /* ปิดการใช้งาน hover บน mobile */
  [class*="dropdown"] {
    @mouseenter="";
    @mouseleave="";
  }
}
</style>