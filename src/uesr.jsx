import { use } from "react"

export default function User({fetchUser}){
    const users = use(fetchUser);
    return(
        <div className="card">User:{users.length}</div>
    )
}