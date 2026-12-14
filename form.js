
            function validateForm(){
                let name = document.getElementById("name").value.trim();
                let email = document.getElementById("email").value.trim();
                let password = document.getElementById("password").value;
                let message = document.getElementById("message");
                
                if(name==="" || email==="" || password==="") {
                    message.style.color="red";
                    message.innerHTML="All fields are required !";
                    return false;
                }
                
                if(password.length < 8) {
                        message.style.color="red";
                        message.innerHTML="Password must be 8 characters !";
                        return false; 
                    }
                    
                    message.style.color="green";
                    message.innerHTML="Ragistration Successful";
                    return true;
                    }
            
   
   