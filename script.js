const item = document.querySelector("#item");
const toDoBox = document.querySelector("to-Do-Box ");

item.addEventListener(
    "Keyup",
    function(event){
        if(event.key =="Enter"){
         addToDo(this.value);
            this.value="";
        }
    }
)
const addToDo =(item)=>{
    const listitem = document.createElement("li");
    listitem.innerHTML=` ${item} 
    <i class="fas fa-times"></i>
    `;
    listitem.addEventListener("click",
        function(){
            this.classList.toggle("done");
        }
    )
    listitem.querySelector("i").addEventListener("click",
    function(){
        this.parentElement.remove();
    }
    )
    toDoBox.appendChild(listitem);
}