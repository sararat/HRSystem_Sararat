<script setup>
import Mybar from './views/mybar.vue';
//import Signup from './pages/signup.vue';
</script>
<template>
  <div id='app'>
    <Mybar />
    <router-view />
    <footer class="bg-blue-300 text-center py-5 text-gray-800 text-sm mt-2 
      absolute inset-x-0 bottom-0 h-16" style="font-family: 'Prompt', sans-serif;">
      © 2026 วิทยาลัยเทคนิคขอนแก่น — ระบบประเมินบุคลากร
    </footer>
  </div>
  <main>
    <!--  <Signup/>  /> -->
  </main>
</template>
<script>
export default {
  name: 'App',  
  component: {
    Mybar,//Signup  
  }
}
</script>
