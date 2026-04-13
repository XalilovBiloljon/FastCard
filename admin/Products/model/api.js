import { adres } from "../../../config/config.js";
import { showtable } from "./dom.js";

export async function get(page=1,limit=8) 
{
   try {
    let {data} = await axios.get(`${adres}/products?_page=${page}&_limit=${limit}`)
    showtable(data)
    
   } catch (error) {
    console.error(error);
    
   } 
}

export async function filterUser(filter) 
{

    try {
          if(filter=="")
        {
            get()
        }  
        else
        {
            let {data} = await axios.get(`${adres}/products?title_like=${filter}`)
            showtable(data)
        }
    } catch (error) {
        console.error(error);
        
    }
}

export async function deleteUser(id) 
{
    try {
        await axios.delete(`${adres}/products/${id}`)
        get()
    } catch (error) {
        console.error(error);
        
    }
}


export async function deleteid(id) {
    try {
        await axios.delete(`${adres}/products/${id}`)
        get()
    } catch (error) {
        console.error(error);
        
    }
}
