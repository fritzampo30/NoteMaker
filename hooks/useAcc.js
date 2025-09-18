import { useContext } from "react";
import { accContext } from "../contexts/accContext";

export function useAcc(){
    const context = useContext(accContext)

    if(!context){
        throw new Error('Outside the scope of the Acc Provider')
    }

    return context
}
