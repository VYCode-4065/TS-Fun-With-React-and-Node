class circleArea{
    public length:number;
    public width:number;

    constructor(length:number,width:number){
        this.length = length;
        this.width = width;
    }

    getArea(){
        return this.length*this.width;
    }
}

new circleArea(5,7).getArea();

class Shop{
    protected shopName:string = "Myshop";
}

class Branch extends Shop{
    getShopName(){
        return this.shopName;
    }
}

new Branch().getShopName();

// Private member decleration 

class Wallet{
    private _balance:number; // _balance -> Underscore is the naming convention not more than that 
    constructor(balance:number){
        this._balance = balance;
    }
}

class User{
    public username:string;
    #password:number;
    constructor(username:string){
        this.username = username
        this.#password = 20
    }

    set password(pass:number){
        if(pass<4000){
            throw new Error("Invalid password")
        }
        this.#password = pass
    }
    get password(){
        return this.#password
    }
}

new User('Vishal').password = 20;

class Country{
    readonly totalStates:number = 29;

    getTotalStates(){
        return this.totalStates;
    }
}

new Country().getTotalStates()


class Math{
    static PI:number = 3.141

}

Math.PI // This is over the class not depended on the object of class 


abstract class Base{
    abstract baseUser:string; // can be abstract private baseUser or public or protected
    abstract findUser():string;
}

class Child extends Base{
    constructor(public baseUser:string){ // We can directly declare and intilized the field which is same as 
    /*
        class some{
        
        field:string
        }
    */
        super()
        baseUser = baseUser
    }
    findUser(): string {
        return this.baseUser
    }
}

class Car{
    constructor(public brandName:string){}
    getBrand(){
        return this.brandName;
    }
}

new Car("Mercediece").getBrand();