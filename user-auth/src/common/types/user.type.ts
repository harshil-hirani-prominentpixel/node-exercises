export interface IUser {
    id : number;
    name : string;
    email : string;
    password : string;
    isActive : boolean;
    isAdmin : boolean;
    createdAt : Date;
    updatedAt : Date;
}