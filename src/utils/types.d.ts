export enum UpdateMode{
    DEFAULT,EDIT_PROFILE,CHANGE_PASSWORD
}


export interface UserData{

    firstName:string,
    lastName:string,
}


export interface UserRegister extends UserData {
    login:string,
    password:string,
}


export interface UserProfile extends UserData {
    login: string,
    roles: string[]
}

export type UpdateProfileArgs = {
    user: UserProfile;
    token: string;
};

export type ChangePasswordArgs = {
    oldPassword: string;
    newPassword: string;
    token: string;
};
