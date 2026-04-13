import { adres } from "../../config/config.js"

let h1karzina = document.querySelector(".h1karzina")
let {data} = await axios.get(`${adres}/cart`)
h1karzina.innerHTML=data.length

let loginform = document.querySelector(".loginform")

loginform.onsubmit=async(event)=>
{
    event.preventDefault()
    try {
        let {data} = await axios.get(`${adres}/usersxo?email=${loginform["email"].value}&password=${loginform["password"].value}`)
        if(data.length>0)
        {
            let user = data[0]
            if(user.email === loginform["email"].value && user.password===loginform["password"].value)
            {

                localStorage.setItem("user",JSON.stringify(user))
                alert("Хуш омадед, " + user.name);
                location = "../home/home.html";
            }

else {
                
                alert("Парол нодуруст аст!");
            }
        } else {

            alert("Email ё парол хато аст!");
        }

    } catch (error) {
        console.error(error);
        alert("Хатогии техникӣ: " + error);
    }
}