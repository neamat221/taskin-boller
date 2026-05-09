// Friend.jsx

import { use } from "react"

export default function Friend({ fetchPomis }) {

    // handle undefined promise error
    if (!fetchPomis) {
        return <h3>No Friends Data</h3>
    }

    const friends = use(fetchPomis)

    return (
        <div className="card">
            <h3>Friends</h3>

            {friends && Array.isArray(friends) && (
                <ul className="card">
                    {friends.map((friend) => (
                        <li className="card" key={friend.id}>
                            {friend.name}
                            <br></br>
                            {friend.id}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}                                            