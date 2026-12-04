import React, { useState } from 'react'


function Dashboard() {
  const [posts, setposts] = useState([])

  const getposts = async () => {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts")
      const data = await response.json()
      setposts(data)

    } catch (error) {
      console.log("error", error)

    }


  }

  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={getposts} className='h-10 w-20 bg-amber-300'>Click me to get data</button>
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

export default Dashboard
