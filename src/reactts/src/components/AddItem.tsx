import React, { useState } from "react"
import type { item } from "../types/types"

interface AddItemProps{
    handleAddItem(order:{}):void
}

const AddItem = ({handleAddItem}:AddItemProps) => {

    const [addItem,setAddItem] = useState<item>({
        name:'',
        id:crypto.randomUUID(),
        price:0
    })
    
    function handleSubmit(e:React.SubmitEvent<HTMLFormElement>){
        e.preventDefault();
        handleAddItem(addItem);
        setAddItem({
            name:'',
            id:'',
            price:0
        })
    }

  return (
    <form onSubmit={handleSubmit}>
        <div className="grid text-left gap-2">
        <label htmlFor="name" >Enter Name </label>
        <input autoComplete="off" type="text" name="name" className="outline-none border rounded-xl px-3 py-1 focus-within:shadow-lg focus-within:shadow-teal-300" placeholder="Enter the item name e.g. Milk" value={addItem?.name} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{
            setAddItem(prev=>(
                 {
                    ...prev,
                    [e.target.name]:e.target.value
                }
            ))
        }}/>
        </div>
        <div  className="grid text-left gap-2">
        <label htmlFor="price">Enter Price </label>
        <input type="text" autoComplete="off" name="price" placeholder="Enter the item price e.g. 40" className="outline-none border rounded-xl px-3 py-1 focus-within:shadow-lg focus-within:shadow-teal-300"  value={addItem.price>0?addItem.price:''} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{
            setAddItem(prev=>(
                 {
                    ...prev,
                    [e.target.name]:e.target.value
                }
            ))
        }}/>
        </div>
        <button className="mt-5" type="submit">Add item</button>
    </form>
  )
}

export default AddItem