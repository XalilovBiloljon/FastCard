import { adres } from "../../config/config.js"

let formAdd = document.querySelector(".formAdd")
let btnclose = document.querySelector(".btnclose")
let files = null


formAdd["image"].onchange=()=>
{
    let file = formAdd["image"].files[0];
    let reader = new FileReader();
    reader.readAsDataURL(file)
    reader.onload=()=>
    {
        files=reader.result;
    }
}



btnclose.onclick=()=>
{
    history.back()
}

formAdd.onsubmit=(event)=>
{
 event.preventDefault()
 let newProduct={
    title:formAdd["name"].value,
    price:formAdd["price"].value,
    image:files,
    category:formAdd["category"].value,
    stock:formAdd["stock"].value
 }
 postUser(newProduct)
 formAdd.reset()
 location="../Products/Products.html"
}


async function postUser(user) {
  try {
    await axios.post(`${adres}/products`, user);
  } catch (error) {}
}