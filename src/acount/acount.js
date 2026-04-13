import { adres } from "../../config/config.js"

let h1karzina = document.querySelector(".h1karzina")
let {data} = await axios.get(`${adres}/cart`)
h1karzina.innerHTML=data.length

let h1cancel = document.querySelector(".h1cancel")
h1cancel.onclick=()=>
    {
        history.back()
    }
    
    
 let formAcount = document.querySelector(".formAcount")
 