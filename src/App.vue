<script setup>
import Mybar from './views/mybar.vue';
//import Main from './views/main.vue';
//import Evaluationform from './views/evaluationform.vue';
import Signup from './pages/signup.vue';
</script>
<template>
  <header>
    <Mybar /> 
  </header>
  <main>
    <!--<Main />
    <Evaluationform /> -->
    <Signup/> 
  </main>
  <footer class="bg-blue-300 text-center py-5 text-gray-800 text-sm mt-2" 
  style="font-family: 'Prompt', sans-serif;">
      © 2025 วิทยาลัยเทคนิคขอนแก่น — ระบบประเมินบุคลากร
  </footer>
</template>
<script>
export default{
  name : 'App',
  component : {
    Mybar ,Signup //Main, //Evaluationform 
  }
}
</script>

