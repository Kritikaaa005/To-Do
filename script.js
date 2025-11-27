const userInput = document.getElementById('input')
const taskList = document.getElementById('list-container')
const buttonClick  = document.getElementById('buttonClick')

buttonClick.addEventListener('click',(e)=>{
    if(userInput.value===''){
        alert('Please write something!')
    }else{
        let li = document.createElement('li')
        li.innerHTML=userInput.value
        taskList.appendChild(li)
        let span = document.createElement('span')
        span.innerHTML='\u00d7'
        li.appendChild(span)
    }
    userInput.value=''
    saveData()
})

taskList.addEventListener('click',(e)=>{
        if(e.target.tagName==='LI'){
            e.target.classList.toggle('checked')
            saveData()
        }else if(e.target.tagName==='SPAN'){
            e.target.parentElement.remove();
            saveData()
        }
},false)

function saveData(){
    localStorage.setItem('data',taskList.innerHTML)
}

function getData(){
    taskList.innerHTML=localStorage.getItem('data')
}
getData()