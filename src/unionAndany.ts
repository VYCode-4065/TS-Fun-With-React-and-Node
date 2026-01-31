let subs:string|number = 20

subs = '1M';

let apiRequestMode:'pending'|'success'|'reject' = 'pending'


console.log(apiRequestMode);

apiRequestMode = 'success'

console.log(apiRequestMode);

let airlinesSeat:'aisle'|'window'|'middle' = 'aisle'

console.log(airlinesSeat)

let orders = ['20','18','40','30','19']


let currentOrder:string | undefined;

for(const order of orders){
    if(order === '18'){
        currentOrder = order
        break;
    }
}

console.log(currentOrder)
