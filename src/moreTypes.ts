let response:any = "Vishal";

const responseLen:number = (response as string).length;

console.log(responseLen);

type Book = {
    name:string;
    price:number;
    author:string;
}

const bookString = '{"name":"The Life","price":"49","author":"Vishal"}'

const bookObj = JSON.parse(bookString) as Book

console.log(bookObj)


const inputElement = document.querySelector('h1') as HTMLInputElement

let value:any = "40";

value = 20;
value = 2.8;
value = true;

value.toUpperCase();

let newValue:unknown = "40";

newValue = 20;
newValue = 2.8;
newValue = true;

if(typeof newValue === 'string'){
    newValue.toUpperCase();
}

try {
    
} catch (error) {
    if(error instanceof Error){
        console.log(error.message)
    }
    console.log("Error ",error)
}


type Role = "admin"|"user"

function redirectByRole(role:Role):void{
    if(role === 'admin'){
        console.log('Redirect to admin')
        return;
    }
    else if(role === 'user'){
        console.log('Redirect to user')
        return;
    }
    role
    
}

// function neverReturn():never{
    
//     while(true){}
// }