import { createContext } from "react";

export const ApiEndPointContext = createContext<any>("");

export const ApiEndPointProvider = ({children}:any)=>{
  const apiEndPoint = "https://vascontactapi.webluna.org/api/client";
  // const apiEndPoint = "http://localhost:7000/api/client";
const headers = {
    "vascontact-api-auth": "4f86cb3c2e1e295dc4964d817ce89505",
  }
  return <ApiEndPointContext.Provider value={{apiEndPoint,headers}}>{children}</ApiEndPointContext.Provider>
}