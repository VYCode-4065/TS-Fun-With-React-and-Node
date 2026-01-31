import { useState } from "react"
import type { item } from "../types/types"
import AddItem from "./AddItem"
import { contextStoreData } from "../store/itemContext"


const ItemList = () => {


    const contextData = contextStoreData()

    if(Array.isArray(contextData)&&contextData?.itemList.length<0 || contextData?.itemList === undefined){
        throw new Error("Item list is empty !")
    }

    const [newItem,setNewItem] = useState<item[]>(contextData?.itemList)
    const handleAddItem = (order:item)=>{
        setNewItem(prev=>[...prev,order])
    }
  return (
    <div className="grid grid-cols-2 col-span-2 gap-2">
       <div>
         <h2 className="font-semibold  text-2xl ">Shop items are</h2>
        <div className="my-5 border space-y-4 px-5 py-3 rounded-xl">
            {
                newItem.map((item)=>(
                    <div key={item.id} className="border rounded-lg shadow-lg drop-shadow-rose-400 shadow-pink-500 hover:scale-105 duration-300">
                        <h3>Name : {item.name}</h3>
                        <p>Price : {item.price}</p>
                    </div>
                ))
            }
        </div>
       </div>
        
      <div>
        <AddItem handleAddItem = {handleAddItem}/>
      </div>
    </div>
  )
}

export default ItemList