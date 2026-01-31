const numSeries:number[] = [1,3,4,5]

// This will allow us to choose any predefined or cutom datatypes here ...
const num:Array<string> = ['Hello','Typescript']


// Custom objects array
type User = {
    name:string;
    age:number;
    isAuthenticated:boolean
}


const UserList:User[] = [
    {
        name:'Vishal',
        age:20,
        isAuthenticated:true
    },
    {
        name:'Vicky',
        age:20,
        isAuthenticated:true
    },
]


// This will restrict that we can only read the data and can't modify or delete it.
const country:readonly string[] = ['India','Japan','France','Switezerland','Europe','Euthopoia','South-Arabia']

// country[1] = 'change';
// delete country[0];


// Two dimensional array 

const matrix:number[][] = [
    [1,2,3],
    [4,5,6]
]


// Touples in ts

// Unnamed touples
let student:[string,number] = ['Vishal',20]

student = ['Vicky',12];

// Readonly unnamed touples

const countryTouples:readonly [string] = ['India']


// Named touples 

let studentData:[name:string,course:string];

studentData = ['vishal','bca']



// Enums in ts

enum Web_Developer {
    JUNIOR,
    EXPERIENCED,
    SENIOR
}

const developerByExperience = Web_Developer.EXPERIENCED

enum techStack {
    MERN = 'mern',
    MEAN = 'mean',
    NEXT = 'next'
}

const developerTechStack = techStack.MERN


// Constant enums

const enum CityRto{
    GONDA = 43,
    FAIZABAD = 42,
    BALRAMPUR = 47,
    LUCKNOW = 29
}


const cityRtoCode = CityRto.GONDA;

// Gotcha of touple

const COUNTRY:[name:string,capital:string] = ['Nepal','Kathmandu']

// COUNTRY.push('some other') <--This is the gotcha of touple because behind the scene touple is an array and array allow push operations -->

 