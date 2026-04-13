import { adres } from "../../config/config.js"

let user = JSON.parse(localStorage.getItem("userInfo"))

let h1catigor= document.querySelector(".h1catigor")
let h1title= document.querySelector(".h1title")
let imginfo= document.querySelector(".imginfo")
let h1div2= document.querySelector(".h1div2")
let h1price= document.querySelector(".h1price")
let divinfo= document.querySelector(".divinfo")

let btnminus = document.querySelector(".btnminus")
let btnplus = document.querySelector(".btnplus")
let h1cnt = document.querySelector(".h1cnt")
let cnt= 1
btnplus.onclick=()=>
{
    cnt++
    h1cnt.innerHTML=cnt
}
btnminus.onclick=()=>
{
    if(cnt>1)
    {
        cnt--
        h1cnt.innerHTML=cnt
    }
}

let h1karzina = document.querySelector(".h1karzina")
let {data} = await axios.get(`${adres}/cart`)
h1karzina.innerHTML=data.length

async function getinfo(limit= 4) 
{
   try {
    let {data} = await axios.get(`${adres}/products?_limit=${limit}`)
    showProduct(data)
    
   } catch (error) {
    console.error(error);
    alert(error)
    
   } 
}
getinfo()


async function postkart(user) 
{
   try {
    await axios.post(`${adres}/cart`,user)

   } catch (error) {
    console.error(error);
        alert("In praductro shumo alakay dored")
    
   } 
}

function showProduct(data) 
{
   divinfo.innerHTML=""
   
   data.forEach((user)=>
{
    let divUser= document. createElement("div")
    divUser.classList.add("divUser")
divUser.innerHTML=`
<div style="background-color: #F5F5F5; height: 250px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
    <div class="posit">
        <div class="skidka">-40%</div>
        <img style="cursor: pointer;" class="btnInfo" src="../Fill Eye.png" alt="">
    </div>
    <img style="width: 150px; height: 140px;" src="${user.image}" alt="">
<button class="btnKar">Add To Cart</button>
</div>
<h1 style="font-size: 16px; font-weight: 500; margin-top: 10px;">${user.title}</h1>
<div style="display: flex; align-items: center; gap: 10px; margin-top: 12px;">
<h1 style="font-size: 16px; font-weight: 500; color: #DB4444;">$${user.price}</h1>
<h1 style="font-size: 16px; font-weight: 500; color: gray; text-decoration: line-through;">$160</h1>
</div>
<img style="margin-top: 12px;" src="../Frame 566.png" alt="">
`
let btnKar = divUser.querySelector(".btnKar")
btnKar.onclick=()=>
{
  postkart(user)
}
  let btnInfo = divUser.querySelector(".btnInfo")
  btnInfo.onclick=()=>
  {
    localStorage.setItem("userInfo",JSON.stringify(user))
    location="./../info/info.html"
  }

    divinfo.append(divUser)
})  
}


h1catigor.innerHTML=`${user.category}`
h1title.innerHTML=`${user.title}`
h1div2.innerHTML=`${user.title}`
h1price.innerHTML=`$ ${user.price}`
imginfo.src=`${user.image}`
