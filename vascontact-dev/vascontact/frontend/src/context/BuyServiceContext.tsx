import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { ApiEndPointContext } from "./ApiEndPointContext";

export const BuyServiceContext = createContext<any>("");

export const BuyServiceProvider = ({children}:any)=>{
    const {apiEndPoint,headers} = useContext(ApiEndPointContext);
    const [service, setService] = useState([]);
    useEffect(() => {
      axios
        .get(`${apiEndPoint}/serviceForSelling`, {headers})
        .then((res) => setService(res.data.data));
    }, []);
  return <BuyServiceContext.Provider value={[service, setService]}>{children}</BuyServiceContext.Provider>
}