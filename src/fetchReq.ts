interface Todo {
    userId:number;
    id:number;
    title:string;
    completed:boolean;
}

const fetchTodo = async()=>{

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')

        const data:Todo = await response.json();

        if(!response.ok){
            throw new Error(`HTTP error ${response.status}`)
        }
        console.log(data)

    } catch (error:any) {
        if(error instanceof Error){
            console.log(`Error at fetch req file : ${error.message}`)
        }
        console.log(error)
    }

}

fetchTodo();

export default fetchTodo