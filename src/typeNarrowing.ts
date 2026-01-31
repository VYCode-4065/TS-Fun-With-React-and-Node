function performanceCheck(level:string|number){
    if(typeof level === 'string'){

        return `Level of performance is : ${level}`;
    }
    return `Level of performance at : ${level}`
}

console.log(performanceCheck('Strong'))


class admin {
    role(){
        console.log('this is the admin class ')
    }

}
class user {
    role(){
        console.log('this is the user class ')
    }

}
class superadmin {
    role(){
        console.log('this is the superadmin class ')
    }

}

function userRole(role:admin|user|superadmin){
    if(role instanceof admin){
        console.log('This is admin ')
        role.role()
    }
    else if(role instanceof user){
        console.log('This is the user')
        role.role();
    }
    else if(role instanceof superadmin){
        console.log('This is the super admin ')
        role.role();
    }
}

userRole(new admin())

try {

    throw new Error('This is manual error !')
    
} catch (error) {
    console.log(error instanceof Error ? error.message :'Unknown '+error)
}


type course = {
    type:string;
    length:number;
}

function registerCourse(courses:any):courses is course{
    return (
        typeof courses === 'object'&&
        courses!==null&&
        courses.type === 'string'&&
        courses.length === 'number'
    )
}

console.log(registerCourse({
    type:'Computer Science',
    length:40
}));


type NormalUser = {type : 'normalUser',role:'normal',task:'basic task'};
type AdminUser = {type : 'adminUser',role:'admin',task:'advance task'};
type SuperAdminUser = {type : 'SuperAdminUser',role:'SuperAdmin',task:'super advance task'};

type UserRole = NormalUser|AdminUser|SuperAdminUser;

function userSelection(userType:UserRole){
    switch (userType.type) {
        case 'normalUser':
            console.log('This is normal user with basic task ')
            break;
        case 'adminUser':
            console.log('This is admin user with advance task ')
            break;
        case 'SuperAdminUser':
            console.log('This is super admin with super advance task ')
            break;
    }
}

const noramlUser:NormalUser = {
    type:'normalUser',
    role:'normal',
    task:'basic task'
};
userSelection(noramlUser)