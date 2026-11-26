<template>
  <div class="w-full py-20 place-items-center " style="font-family: 'Prompt', sans-serif;">
    <h2>ข้อมูลผู้ถูกประเมิน</h2>
    <p>ชื่อ-สกุล : {{ name }}</p>
    <p>ตำแหน่ง : {{ position }}</p>
    <p>แผนก : {{ department}}</p>
    <p>รอบการประมเิน : {{ period }}</p>
   
    <h2>ผลการประเมิน</h2>
    <p>ความรับผิดชอบ : {{ responsibility }}</p>
    <p>การทำงานเป็นทีม : {{ teamwork }}</p>
    <p>การตรงต่อเวลา : {{ punctulity }}</p>
    <hr> 
    <p><strong>คะแนนเฉลี่ย : {{ ((responsibility + teamwork +punctulity)/3).toFixed(2)}}</strong></p>
  </div>
</template>

<script>
  export default{
    data(){
      return{
        name : 'นาย/นส.........',
        position : 'ครู',
        department : 'แผนกวิชาเทคโนโลยีสารสนเทศ',
        period : 'รอบประเมินที่ 2/2569',
        responsibility : 4.0,
        teamwork : 3.5 ,
        punctulity : 4.5

      }
    }
  }
</script>