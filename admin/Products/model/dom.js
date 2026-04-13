import { deleteid, deleteUser, filterUser, get } from "./api.js"

let tbody= document.querySelector(".tbody")
let btnprev= document.querySelector(".btnprev")
let btnnext= document.querySelector(".btnnext")
let inpSearch= document.querySelector(".inpSearch")
let page = 1
let limit = 8
let ids =[]


inpSearch.oninput=()=>
{
    filterUser(inpSearch.value)
}

btnnext.onclick=()=>{
    page++
    get(page,limit)
}
btnprev.onclick = () => {
    if (page > 1) {
        page--;
        get(page, limit );
    }
}

export function showtable(data) 
{
   tbody.innerHTML=""
   data.forEach((user)=>
{
    let trUser = document.createElement("tr")
    trUser.innerHTML=`
    <td><input class="check" type="checkbox"></td>
<td>
    <div style="display: flex; align-items: center; gap: 13px;">
<img style="width: 48px; height: 48px; border-radius: 5px;" src="${user.image}" alt="">
<h1 style="font-size: 14px; font-weight: 500;color: #131523;">${user.title}</h1>
    </div>
</td>
<td style="font-size: 14px; font-weight: 400; color: #131523; ">${user.stock} in stock</td>
<td style="font-size: 14px; font-weight: 400; color: #131523; ">${user.category}</td>
<td style="font-size: 14px; font-weight: 400; color: #131523; ">$${user.price}</td>
<td>
    <div style="display: flex; align-items: center; gap: 10px;">
        <img class="btnEdit"  src="../13 Edit.png" alt="">
        <img class="btnDelete"   src="../09 Delete.png" alt="">
    </div>
</td>
    `

        let btnEdit = trUser.querySelector(".btnEdit")
    btnEdit.onclick=()=>
    {
        localStorage.setItem("edit", JSON.stringify(user))
        location="../../../admin/edit/edit.html"
    }

let check= trUser.querySelector(".check")
    check.onclick=()=>
    {
        if(check.checked)
        {
            ids.push(user.id)
        }
        else{
         ids = ids.filter((id) => id != user.id);

        }
    }
    document.querySelector(".btndeleteeeed").onclick=()=>
    {
        ids.forEach((id)=>
        {
            deleteid(id)
        })
    }



    trUser.querySelector(".btnDelete").onclick=()=>
    {
        deleteUser(user.id)
    }



    tbody.append(trUser)
}) 
}