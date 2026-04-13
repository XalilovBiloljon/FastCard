
import { adres } from "../../config/config.js";


let boxpraducts = document.querySelector(".boxpraducts")
let product2 = document.querySelector(".product2")
let praduct3 = document.querySelector(".praduct3")
let divslug = document.querySelector(".divslug")
let imgTimeout = document.querySelector(".imgTimeout");
let btnclose = document.querySelector(".btnclose");

function restartImageAnimation() {
    imgTimeout.classList.remove("image-luxury-appear");
    
    void imgTimeout.offsetWidth; 
    
    imgTimeout.classList.add("image-luxury-appear");
}


restartImageAnimation();


setInterval(restartImageAnimation, 10000);


btnclose.onclick = () => {
    
    let confirmLogout = confirm("Оё шумо дар ҳақиқат мехоҳед аз аккаунт бароед?");

    if (confirmLogout) {
        localStorage.removeItem("user");
        location = "../SignUp/signup.html";
    }
}


let h1karzina = document.querySelector(".h1karzina")
let {data} = await axios.get(`${adres}/cart`)

h1karzina.innerHTML=data.length


async function get(limit= 4) 
{
   try {
    let {data} = await axios.get(`${adres}/products?_limit=${limit}`)
    showProduct(data)
    
   } catch (error) {
    console.error(error);
    alert(error)
    
   } 
}
get()


async function get2(limit= 4) 
{
   try {
    let {data} = await axios.get(`${adres}/products?_limit=${limit}`)
    showProduct2(data)
    
   } catch (error) {
    console.error(error);
    alert(error)
    
   } 
}
get2()

async function get3() 
{
   try {
    let {data} = await axios.get(`${adres}/products`)
    showProduct3(data)
    
   } catch (error) {
    console.error(error);
    alert(error)
    
   } 
}
get3()

async function getslug() 
{
   try {
    let {data} = await axios.get(`${adres}/category`)
    slugshow(data)
    
   } catch (error) {
    console.error(error);
    alert(error)
    
   } 
}
getslug()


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
   boxpraducts.innerHTML=""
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

    boxpraducts.append(divUser)
})  
}



function showProduct2(data) 
{
   product2.innerHTML=""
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
    product2.append(divUser)
})  
}

function showProduct3(data) 
{
   praduct3.innerHTML=""
   data.slice(4,12).forEach((user)=>
{
    let divUser= document. createElement("div")
    divUser.classList.add("divUser")
divUser.innerHTML=`
<div style="background-color: #F5F5F5; height: 250px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
    <div class="posit">
    
        <img style="cursor: pointer; margin-left: 190px;" class="btnInfo" src="../Fill Eye.png" alt="">
    </div>
    <img style="width: 160px; height: 150px;" src="${user.image}" alt="">
<button  class="btnKar">Add To Cart</button>
</div>
<h1 style="font-size: 16px; font-weight: 500; margin-top: 10px;">${user.title}</h1>
<div style="display: flex; align-items: end; gap: 10px; margin-top: 1px;">
<h1 style="font-size: 16px; font-weight: 500; color: #DB4444;">$${user.price}</h1>
<img style="margin-top: 12px;" src="../Frame 566.png" alt="">
</div>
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
    praduct3.append(divUser)
})  
}


function slugshow(data) 
{
   divslug.innerHTML=''
   data.forEach((user)=>
{
    let divUser= document.createElement("div")
 divUser.innerHTML=`
 <h1 class="btnfilter" style="font-size: 18px; font-weight: 500; margin-top: 18px; cursor:pointer;">${user.name}</h1>
 `
 let btnfilter= divUser.querySelector(".btnfilter")
 btnfilter.onclick=()=>
 {
    localStorage.setItem("filterCategory", user.slug);
    location.href = "../products/products.html";
 }

    divslug.append(divUser)
}) 
}