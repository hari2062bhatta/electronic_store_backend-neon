
export interface IUser{
    fullName:string,
    email:string,
    contact:string,
    password:string,
    age?:number,
    role:"User"|"Admin"
    address:string
}

export interface AuthUser{
    id:string,
    role:"Admin"|"User"
}
declare global{
    namespace Express{
            interface Request{
                user?:AuthUser
            }
    }
}