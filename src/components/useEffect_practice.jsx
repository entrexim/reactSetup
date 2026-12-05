import React, { useEffect, useState } from 'react'

export default function useEffect_practice() {
    const [posts, setposts] = useState([])


    useEffect(() => {
        const getposts = async () => {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/posts")
                const data = await response.json()
                setposts(data)

            } catch (error) {
                console.log("error", error)

            }


        }
        getposts();
    }, [])



    return (
        <div>
            <h1> UseEffect Dashboard</h1>
           
            {
                posts.map((post) => (
                    <div key={post.id}>
                        <p>{post.id}</p>
                        <h1>{post.title}</h1>
                        <p>{post.body}</p>
                    </div>
                ))
            }

        </div>
    )
}
