export const base_url = "https://accounting65-production.up.railway.app";

export const createToken = (login:string,password:string) =>{
    return `Basic ${btoa(`${login}:${password}`)}`;
}



export const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) return error.message;
    return String(error);
};