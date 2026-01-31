function loginUser(username:string,password:string|number):void{
    console.log(`Username is : ${username} logged in with password ${password}`)
}

loginUser('Vishal','1234hello')


type ResponseUser = {
    name:string;
    profilePic:string;
    age:number
}

function returnUser(userId:string):ResponseUser{
    return {
        name:'Vishal',
        profilePic:'something',
        age:20
    }
}


function returnFun(user:{}):{name:string;age:number}
{

    for(const val in user){
        console.log(val)
    }
    return {
        name:'Hello',
        age:20
    }
}

function optionalFun(userId:string,bio?:string):string|number{

    if(true){
        return 20;
    }
    return 'Hello vishal'
}

