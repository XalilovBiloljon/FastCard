import { adres } from "../../config/config.js"

let h1karzina = document.querySelector(".h1karzina")
let divbox = document.querySelector(".divbox")

async function getcart() 
{
  try {
     let {data} = await axios.get(`${adres}/cart`)
     showcart(data)
     h1karzina.innerHTML=data.length
  } catch (error) {
    console.error(error);
    
  }  
}
getcart()


function showcart(data) 
{
    divbox.innerHTML=""
    data.forEach((user)=>
    {
        let divUser2 = document.createElement("div")
        divUser2.classList.add("divUser2")
        divUser2.innerHTML=`
        <div style="display: flex; align-items: center; gap: 20px;">
<img style="width: 54px; height: 54px; " src="${user.image}" alt="">
<h1 style="font-size: 16px; font-weight: 400; ">${user.title}</h1>
</div>
<h1 style="font-size: 16px; font-weight: 400; ">$${user.price}</h1>
        `
        divbox.append(divUser2)
    })
}

