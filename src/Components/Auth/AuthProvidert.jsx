import React, { createContext, useState } from 'react'
import { getLocalStorage ,setLocalStorage} from '../../utils/LocalStorage';
import { useEffect } from 'react';

export const Authcontext = createContext();

 const AuthProvider = ({children}) => {

   const [userData, setuserData] = useState(null)

useEffect(() => {
  setLocalStorage()
  const {employee} = getLocalStorage();
          setuserData(employee)

  
},[])


  return (
    <div>
          <Authcontext.Provider value={[userData,setuserData]}>
                    {children}
          </Authcontext.Provider>
    </div>
  )
}

export default AuthProvider