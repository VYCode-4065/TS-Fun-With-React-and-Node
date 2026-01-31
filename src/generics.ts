function wrapInArray<T>(item:T):T[]{
    return [item]
}

wrapInArray("Hello");
wrapInArray(20);
wrapInArray({flavor:"Ginger"})

function genericFun<A,B>(a:A,b:B):[A,B]{
    return [a,b];
}

genericFun('Vishal',23)
genericFun({flavor:'Masala'},['Hello'])
genericFun({some:'vishal',[40]:'yes it works'},true)

function convertInNumber<A,B>(a:A,b:B):number{
    const result:number = (a as number) * (b as number); // Type assertion 
    return result
}

convertInNumber(40,30);
convertInNumber('hello','mello')// Type assertion can be fault so use carefully 


interface Box<T>{
    content:T
}

const contentBox:Box<number> = {
    content:40
}

interface ApiResponse<T>{
    status:number;
    data:T
}

const awaitResponse:ApiResponse<{}> = {
    status:200, // ok
    data:{something:'True'}
}


