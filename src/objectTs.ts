type book = {
    title: string;
    author: string;
    year: number;
}

const myBook: book = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    year: 1925
};

console.log(myBook);

type point = {
    x: number;
    y: number;
}
function printPoint(pt: point) {
    console.log(`x: ${pt.x}, y: ${pt.y}`);
}

printPoint({ x: 10, y: 20 });

type User = {
    name: string;
    age: number;
    isAdmin: boolean;
}

type Address = {
    street: string;
    city: string;
    country: string;
}

type Skills = string

type userProfile = {
    user: User;
    address: Address;
    skills: Skills[];
}

const profile:userProfile = {
    user:{
        name:'vishal',
        age:23,
        isAdmin:true
    },
    address:{
        street:'Straight',
        city:'Gr. Noida',
        country:'India'
    },
    skills:['walking','suffering','music']
}

type user = {
    name:string
}

const newuser = {
    name:'vishal',
    age:20
}

// This will not show any error because the newuser object has the required filed of **user** type with the same field name 

const newUserCpy:user = newuser;

// Partial is applied then we can leave the object field empty or can put some of field
type platformUser = {
    firstName:string;
    lastName:string;
    age:number;
}

const newUser:Partial<platformUser> = {
    firstName:'vishal'
}

// Required field allow the user to fill the field even if at the type decleration fields are optional 

type profileUser = {
    firstName:string;
    lastName?:string;
    gender?:"male"|"female"|"other"
}

const newProfileUser:Required<profileUser> = {
    firstName:'Vishal',
    lastName:'Yadav',
    gender:'male'
}

type companyDetails = {
    readonly companyName:string;
    companyAdd:string;
    companyYear:number;
}

const newcompany:companyDetails = {
    companyName:'Vishal pvt. ltd',
    companyAdd:'vishal add',
    companyYear:2026
}

// Reasign value to the field is not allowed when it's decleare as readonly !
// newcompany.companyName = 'some other'


// Pick will allow us to choose out of the fields which are required to us 

type Response = {
    status:boolean;
    statusCode:number;
    data:string | {};
    error:string;
}

const newResponse:Pick<Response,'data'|'statusCode'> = {
    data:'some',
    statusCode:40
}

// Omit will allow us to hide the fields out of the fields which are not required to us . 

type profileResponse = {
    username:string;
    password:string;
    age:number;
    profilePic:string;
}


const newProfileRes:Omit<profileResponse,'password'> = {
    username:'vishal',
    age:20,
    profilePic:'something',
}