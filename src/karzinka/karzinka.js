import { adres } from "../../config/config.js";

let tbody = document.querySelector(".tbody")
let count = document.querySelector(".count")
let h1karzina = document.querySelector(".h1karzina")
let {data} = await axios.get(`${adres}/cart`)
h1karzina.innerHTML=data.length

async function getkart() 
{
   try {
    let {data} = await axios.get(`${adres}/cart`)
    showcart(data)
    
   } catch (error) {
    console.error(error);
    alert(error)
    
   } 
}
getkart()

async function deleteUser(id) 
{
   try {
    await axios.delete(`${adres}/cart/${id}`)
    getkart()
   } catch (error) {
    console.error(error);
    
   } 
}

function updateCartTotal() {
    let subtotals = document.querySelectorAll(".Subtotal");
    let total = 0;
    subtotals.forEach(span => {
        total += Number(span.innerText.replace('$', ''));
    });
    count.innerText = `$${total.toFixed(2)}`;
}




function showcart(data) 
{
   tbody.innerHTML=""
   data.forEach((user)=>
{
    let trUser = document.createElement("tr")
    trUser.classList.add("trUser")
    let quantity = 1;
    trUser.innerHTML=`
    <td>
    <div style="display: flex; align-items: center; gap: 10px;">
<img style="width: 54px; height: 54px; " src="${user.image}" alt="">
<h1 style="font-size: 16px; font-weight: 400;">${user.title}</h1>
    </div>
</td>
<td style="font-size: 16px; font-weight: 400; ">$${user.price}</td>
<td>
    <div style="border: 1px solid #00000080; width: 159px;height: 44px; border-radius: 4px; display: flex; align-items: center; justify-content: space-between;">
<button class="btnminus">-</button>
<h1 class="h1cnt">${quantity}</h1>
<button class="btnplus">+</button>
</div>
</td>
<td class="Subtotal">$${(user.price * quantity).toFixed(2)}</td>
<td><img class="btndelete" style="cursor: pointer;" src="../icon-cancel.png" alt=""></td>


    `
let btnPlus = trUser.querySelector(".btnplus");
        let btnMinus = trUser.querySelector(".btnminus");
        let h1cnt = trUser.querySelector(".h1cnt");
        let subtotalCell = trUser.querySelector(".Subtotal");

    let btndelete = trUser.querySelector(".btndelete")
    btndelete.onclick=()=>
    {
        deleteUser(user.id)
    }

    btnPlus.onclick = () => {
            quantity++;
            h1cnt.innerText = quantity;
            subtotalCell.innerText = `$${(user.price * quantity).toFixed(2)}`;
            updateCartTotal();
        };

        btnMinus.onclick = () => {
            if (quantity > 1) {
                quantity--;
                h1cnt.innerText = quantity;
                subtotalCell.innerText = `$${(user.price * quantity).toFixed(2)}`;
                updateCartTotal();
            }
        };

    tbody.append(trUser)
}) 
updateCartTotal();
}