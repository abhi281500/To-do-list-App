const form = document.querySelector('form')
     const button =  document.getElementById('btn')
     const task = document.getElementById('task')
     const tasklist = document.getElementById('tasklist')
     
     form.addEventListener('submit' ,function(e){
        e.preventDefault()

        const newLi = document.createElement('li');

        const checkbox = document.createElement('input'); // create input
        checkbox.type = "checkbox";                       // set its type
        

        
        if(task.value ===""){
            alert("Please enter a valid task")
            return
        }
        else{ 
            newLi.innerText = task.value;
            tasklist.appendChild(newLi);
            newLi.prepend(checkbox);    // add it to the li at the start

        
        }
        

        const delBtn = document.createElement('button')
        delBtn.innerText = 'Delete'
        newLi.appendChild(delBtn)

        delBtn.addEventListener('click',function(){
            this.parentNode.remove()
         })
  
     })