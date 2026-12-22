import {createContext,useContext,useEffect,useState,type ReactNode,type Dispatch,type SetStateAction} from 'react';
import {initialState,readState,writeState,type State} from '@/lib/career-data';
const Context=createContext<{state:State;setState:Dispatch<SetStateAction<State>>;ready:boolean}>({state:initialState,setState:()=>{},ready:false});
export function CareerProvider({children}:{children:ReactNode}) {const [state,setState]=useState(initialState);const [ready,setReady]=useState(false);useEffect(()=>{setState(readState());setReady(true)},[]);useEffect(()=>{if(ready)writeState(state)},[state,ready]);return <Context.Provider value={{state,setState,ready}}>{children}</Context.Provider>}
export function useCareer(){return useContext(Context)}
