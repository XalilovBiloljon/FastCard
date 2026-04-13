import { adres } from "../../config/config.js"

let btnAllproduct = document.querySelector(".btnAllproduct")
let btnElectronics = document.querySelector(".btnElectronics")
let btnhome = document.querySelector(".btnhome")
let btnMedicine = document.querySelector(".btnMedicine")
let btnsport = document.querySelector(".btnsport")
let range = document.querySelector(".range")
let rangeh1 = document.querySelector(".rangeh1")


let h1karzina = document.querySelector(".h1karzina")
let {data} = await axios.get(`${adres}/cart`)
h1karzina.innerHTML=data.length

let divpraduct = document.querySelector(".divpraduct")

export async function getcatigore() 
{
   try {
    let {data} = await axios.get(`${adres}/products`)
    showProduct2(data)
    
   } catch (error) {
    console.error(error);
    
   } 
}
getcatigore()


range.oninput=()=>
{
    rangeh1.innerHTML=range.value    
}

btnElectronics.onclick= async()=>
{
   let catigore = "electronics"
   filterUser(catigore)
}

btnAllproduct.onclick= async()=>
{
   let catigore = ""
   filterUser(catigore)
}
btnhome.onclick= async()=>
{
   let catigore = "home"
   filterUser(catigore)
}
btnMedicine.onclick= async()=>
{
   let catigore = "Medicine"
   filterUser(catigore)
}
btnsport.onclick= async()=>
{
   let catigore = "sport"
   filterUser(catigore)
}

async function filterUser(filter) 
{
    try {
        if(filter =="")
        {
            getcatigore()
        }
        else
        {

            let {data} =await axios.get(`${adres}/products?category=${filter}`)
            showProduct2(data)
        }
    } catch (error) {
        console.error(error);
        
    }
}

async function getcat() {
    try {
        let  catigoree = localStorage.getItem("filterCategory") || "";
        let { data } = await axios.get(`${adres}/products?category=${catigoree}`);
        
        showProduct2(data);
        

    } catch (error) {
        console.error(error);
    }
}
getcat();



 async function postkart(user) 
{
   try {
    await axios.post(`${adres}/cart`,user)

   } catch (error) {
    console.error(error);
    alert("In praductro shumo alakay dored")
    
   } 
}



function showProduct2(data) 
{
   divpraduct.innerHTML=""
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
    divpraduct.append(divUser)
})  
}