<template>
  <div class="w-full py-20" style="font-family: 'Prompt', sans-serif;">
    <nav class="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div class="w-full flex justify-between items-center px-10 py-4">
        <a href="#" class="flex items-center space-x-3">
          <img src="../assets/icon.png" alt="Logo" class="h-10 w-10 object-contain" />
          <span class="text-2xl font-bold text-blue-700">ระบบประเมินบุคลากร</span>
        </a>

        <ul class="hidden md:flex space-x-6 text-blue-900">
          <li><a href="#"
              class="px-4 py-2 hover:bg-blue-200 rounded-lg font-semibold transition-colors duration-200">หน้าแรก</a>
          </li>
          <li><a href="#"
              class="px-4 py-2 hover:bg-blue-200 rounded-lg font-semibold transition-colors duration-200">แบบประเมิน</a>
          </li>
          <li><a href="#"
              class="px-4 py-2 hover:bg-blue-200 rounded-lg font-semibold transition-colors duration-200">รายงาน</a>
          </li>
          <li><a href="#"
              class="px-4 py-2 hover:bg-blue-200 rounded-lg font-semibold transition-colors duration-200">ผู้ใช้</a>
          </li>
        </ul>

        <div class="hidden md:flex space-x-3">
          <a href="#"
            class="px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-800 rounded-lg font-semibold transition-colors duration-200">
            Sign In
          </a>
          <a href="#"
            class="px-4 py-2 bg-blue-600 hover:bg-blue-200 text-white rounded-lg font-semibold transition-colors duration-200">
            Sign Up
          </a>
        </div>
      </div>
    </nav>
  </div>
</template>

<script>
import logo from "../assets/icon.png"
export default {
  name: "mybar",
  data() {
    return { logo };
  }
};
</script>
<style></style>