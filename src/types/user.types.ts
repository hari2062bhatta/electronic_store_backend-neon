
export interface IUser{
    fullName:string,
    email:string,
    contact:string,
    password:string,
    age?:number,
    role:"User"|"Admin"
    address:string
}