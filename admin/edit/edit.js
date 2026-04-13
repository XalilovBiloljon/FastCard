import { adres } from "../../config/config.js"

let formEdit =document.querySelector(".formEdit")
let btnc =document.querySelector(".btnc")
let imgvay =document.querySelector(".imgvay")
let files = null
btnc.onclick=()=>
{
    history.back()
}

formEdit["image"].onchange = () => {
  let file = formEdit["image"].files[0];
  let reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = () => {
    files = reader.result;
    preview.src = files;
  };
};

let user = JSON.parse(localStorage.getItem("edit"))
imgvay.src = user.image
formEdit["name"].value = user.title
formEdit["category"].value = user.category
formEdit["price"].value = user.price
formEdit["stock"].value = user.stock



formEdit.onsubmit=(event)=>
{
    event.preventDefault();
    let editUser = {
        ...user,
        title:formEdit["name"].value,
        category:formEdit["category"].value,
        price:formEdit["price"].value,
        stock:formEdit["stock"].value,
        image:files
        
    }
    putUser(editUser)

}

async function putUser(user) 
{ 
   try {
    await axios.put(`${adres}/products/${user.id}`,user)
    location="../../admin/Products/Products.html"
   } catch (error) {
    console.error(error);
    
   }  
}



