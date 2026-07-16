import { getUserFromJwt } from "../lib/UserLib";
import type IUser from "../model/IUser";

export default class UserApi {
    static authenticate(login:string, password:string):Promise<IUser> {
        return new Promise<IUser>((resolve, reject) => {
            setTimeout(() => {
                if(login == "user" && password == "123") {
                    let jwt = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyIiwiaWF0IjoxNzgzNDQwMDE5NTcxLCJleHAiOjE3ODQ2NDk2NjIwMDAsIm5hbWUiOiJFeHBlcmluY2VkIFVzZXIiLCJlbWFpbCI6InVzZXJAaS51YSJ9.gzSraSYS8EXBxLN_oWnFSRgCzcmJmMjLiuyu5CSpyHI";
                    resolve( getUserFromJwt(jwt) );
                }
                else {
                    reject(401);
                }
            }, 1000);
        });
    }
}
