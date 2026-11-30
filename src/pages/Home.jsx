import { useState } from 'react'

function Home() {
  const [count, setCount] = useState(0)

  return (
    <div className="home">
        <div className="bg-black text-center text-red-500 text-2xl font-bold mt-10">
                <h1>Welcome to the Home Page</h1>
        </div>
  
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  )
}

export default Home