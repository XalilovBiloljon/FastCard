import { adres } from "../../config/config.js"

let h1karzina = document.querySelector(".h1karzina")
let {data} = await axios.get(`${adres}/cart`)
h1karzina.innerHTML=data.length


let registform = document.querySelector(".registform")

registform.onsubmit = async(event)=>
{
    event.preventDefault()
    let newUser ={
        name:registform["name"].value,
        email:registform["email"].value,
        password:registform["password"].value,
    }
    if (registform["name"].value === "" || registform["email"].value  === "" || registform["password"].value  === "") {
        alert("Лутфан, ҳамаи майдонҳоро пур кунед!");
        return; 
    }
    try {
        let {data} = await axios.post(`${adres}/usersxo`,newUser)
        location="../login/login.html"
        return data
        
        
    } catch (error) {
        console.error(error);
        alert(error)
        
    }
}