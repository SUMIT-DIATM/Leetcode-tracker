//progress ui elements : 
let ds=document.querySelectorAll(".x");
//intilizing all the items
ds.forEach((ele)=>{
  let key =ele.dataset.ds
  if(localStorage.getItem(key)==null) localStorage.setItem(key,0)
})

render();

// render data du{nction :
function render(){
  ds.forEach((ele)=>{
  let key =ele.dataset.ds
  let value =Number(localStorage.getItem(key))
  let img=document.querySelector(`[data-ds="${key}"] img`)
  if(value>=20)  img.setAttribute("src", "tick.jpg");
  ele.textContent=value
})
}


//UI elements:
let btns= document.querySelectorAll(".add")
let confrom_card=document.querySelector(".card")
let yes_btn=document.querySelector(".yes")
let no_btn=document.querySelector(".not-yet")
let timer=document.querySelector(".timer")
let complete_card=document.querySelector(".complete-card")
let complete_card_x=document.querySelector(".close-btn")
let id;//for the timer
let element;
let structure=document.querySelectorAll(".structure")

btns.forEach((btn)=>{
  btn.addEventListener  ("click",(e)=>{
          
           disable_btns()
           yes_btn.disabled=true;
           yes_btn.classList.add("blur")
           element = e.currentTarget
          structure.forEach((ele)=>{
            ele .textContent= element.dataset.ds
          })
           active_yes_btn()
           
           if(localStorage.getItem(`${element.dataset.ds}`)>=20) complete_card.classList.remove("hide")
            else confrom_card.classList.remove("hide")
  })
})  


  yes_btn.addEventListener("click",()=>{
          clearInterval(id)
          yes_btn.disabled=true
          add_data()
          enable_btns()
        })


function add_data(){
          confrom_card.classList.add("hide")
          let key=element.dataset.ds
          let val=Number(localStorage.getItem(`${key}`))
         
            
             if(val>=19){
              let img = element.querySelector("img")
              img.setAttribute("src", "tick.jpg");
              val++
               localStorage.setItem(key,val)
            complete_card.classList.remove("hide");
              render()
            }
          else{
          val++;
          localStorage.setItem(key,val)
          render()
          }
}


complete_card_x.addEventListener("click",()=>{
  complete_card.classList.add("hide")
   enable_btns()
})



no_btn.addEventListener("click",()=>{
   clearInterval(id)
  confrom_card.classList.add("hide")
   enable_btns()
   
})
function disable_btns(){
btns.forEach((btn)=>{
  btn.disabled=true;
})
}
function enable_btns(){
  btns.forEach((btn)=>{
  btn.disabled=false;
})
}
function active_yes_btn(){
  timer.textContent=`5`
      let i=5;
          id=setInterval(()=>{
            if(i==0){
             clearInterval(id)
              yes_btn.disabled=false;
          yes_btn.classList.remove("blur")
            }
            timer.textContent=i
            i--
          },1000)
}