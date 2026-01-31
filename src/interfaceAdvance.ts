interface Chai{
    chaiType:string
}

const masalaChai:Chai = {
    chaiType:'Masala'
}


// Without name method
interface CoffeMachine{
    ():void
}

const newMachine:CoffeMachine = ()=>{console.log('Start machine')}


// With name method
interface Machine{
    start():void
}

const pumpingSet:Machine = {
    start() {
        console.log('Hello dear')
    },
}


// Interface merging functionality
interface User{
    userName:string;
}

interface User{
    age:number;
}

const newUser:User = {
    userName:'Vishal',
    age:23
}


// Multiple inheritance or explicitly merge the interface 

interface A {a:string}
interface B {b:string}
interface C extends A,B {
    c:string
}


const mutipleInherit:C = {
    a : 'Hello',
    b : 'Welcome',
    c : 'Come here !'
}

console.log(mutipleInherit)


// Signature indexing

interface pageRating{
    [functinality:string]:number
}

const vishalSite:pageRating = {
    homePage:4.5,
    aboutUs:4.3,
    contactUs:4.4
}