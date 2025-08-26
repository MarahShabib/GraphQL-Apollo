import React from "react";
import { gql } from "@apollo/client";

import {useQuery} from "@apollo/client/react";


const QUERY_ALL_USERS = gql `
query GetAllUsers {
  users{
    id
    age
    name
    nationality
 
       }
   }
`
function DisplayData(){
    const {data} = useQuery(QUERY_ALL_USERS)
    if (data) {
        console.log(data)
    }
    return <div>
        {data && data.users.map((user) => {
            return <div>
                <h1>Name : {user.name}</h1>
                <h1>age : {user.age}</h1>
            </div>
        }
    )}
    </div>
}

export default DisplayData
