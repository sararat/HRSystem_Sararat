<template>
  <div class="page-container">
  <form  @submit.provent = "submitForm">
    <input v-model = "username" placeholder="Username" /><br/>
    <input v-model = "email" placeholder="Email" /><br/>
    <input v-model = "password" type = "password" placeholder="Password" /><br/>
    <button type="submit">SignUp</button>
    <p>{{ message }}</p>
  </form>
  </div>
</template>

<script>
export default {
  name: "SignUp",
  data() {
    return {
      username : '',
      email : '',
      password : '',
      message : ''
    };
  },
  methods: {
    async submitForm() {
      try {
        const response = await fetch('http://localhost:3000/signup', {
          method: 'POST',
          headers: {
            'Content-Type' : 'application/json'
          },
          body: JSON.stringify({
            username : this.username,
            email : this.email,
            password : this.password,
          })
        });

        if (response.ok) {
          this.form = {
             username : '',
             email : '',
             password : '',
                  
          };
          alert('Signup successful!');
        } 
        else 
        {
          const error = await response.json();
          console.log(error);
          alert('Signup failed: ' + (error.message || 'Unknown error'));
        }
      } 
      catch (err) 
      {
        console.error('Error during signup:', err);
        alert('Error connecting to server');
      }
    },
  },
};
</script>

<style scoped>
.page-container {
  height: auto;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(to right, #3c82c8, #1aa9b0);
  padding: 20px;
  box-sizing: border-box;
}
.signup-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  margin-top: auto;
  margin-bottom: auto;
  padding: 20px;
 
}

form {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  font-family: Arial, sans-serif;
  font-size: 16px;
  color: #333;
  max-width: 400px;
  width: 100%;
  box-sizing: border-box;
  transition: box-shadow 0.3s ease;

}

input {
  margin-bottom: 10px;
  padding: 8px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 100%;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
  color: #333;
  transition: border-color 0.3s ease;
}
input:focus {
  border-color: #4facfe;
  outline: none;
}
select {
  margin-bottom: 10px;
  padding: 8px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 100%;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
  color: #333;
}

button {
  padding: 10px 20px;
  font-size: 16px;
  background-color: #4facfe;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  margin: 10px 0;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}

button:hover {
  background-color: #218838;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.signup-container {
  text-align: center;
  padding: 20px;
  background-color: #f0f0f0;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  width: 100%;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
  color: #333;
  font-size: 18px;
  line-height: 1.5;
}

.signup-container h1 {
  margin-bottom: 10px;
  font-size: 24px;
  color: #333;
  font-weight: bold;
  margin-top: 0;
}

.signup-container p {
  color: #555;
  font-size: 14px;
  margin-bottom: 10px;
  line-height: 1.5;
  text-align: center;
  font-weight: normal;
  margin-top: 0;
}
</style>
