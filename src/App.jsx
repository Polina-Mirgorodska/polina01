
import './App.css'

const text = "Hello"
const message = "WORLD"
const image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBB4LQTn0vRq4ydPLp-uTj_lEUHOHYWUU18JlCq5KuMw&s=10"
const test = "img"

const user = {
  name: "Polina",
  age: 16,
}



function App() {
  return (
    <>
      <h1>{text}</h1>
      <p>{message}</p>
      <img width="300" src={image} alt={test} />
      <p>{user.name}</p>
      <p>{user.age}</p>
    </>
  
  )
}

export default App
