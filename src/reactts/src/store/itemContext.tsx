import { createContext, useContext, useState, type PropsWithChildren} from "react";
import type { item } from "../types/types";

interface itemContextType {
    itemList:item[];
    addItem(item:item):void;
    removeItem(id:number|string):void;
}


const itemContext = createContext<itemContextType|null>(null)



const ItemContextStore = ({children}:PropsWithChildren)=>{

    const [itemList,setItemList] = useState<item[]>([
    {id:1,name:'Soap',price:20},
    {id:2,name:'Shampoo',price:30},
    {id:3,name:'Oil',price:70},
])

    const addItem = (newItem:item)=>{
        setItemList(prev=>[...prev,newItem])
    }

    const removeItem = (id:number|string)=>{
        if(!id) throw new Error("Id is required !")
        
        setItemList(prev=>(
            prev.filter(item=>item.id!==id)
        ))
    }

    return <itemContext.Provider value={
        {
        itemList,
        addItem,
        removeItem
    }
    }>
        {children}
    </itemContext.Provider>
}

export const contextStoreData =()=> useContext(itemContext)

export default ItemContextStore