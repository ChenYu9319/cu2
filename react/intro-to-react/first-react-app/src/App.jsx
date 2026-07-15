import puppyImage from './assets/images.jpg'

function App() {
  return(
    <>
      <h1>My First Customised React App</h1>
      <p>You can put whatever you want inside this React App inside here</p>
      {/* This is the React method of importing image and using it */}
      <img src={puppyImage} alt="An image of a puupy" />
      {/* This is how you would normally use image tags. */}
      {/* The difference is that you MUST remember that the path is relative FROM index.html */}
      {/* That means you must link it ASSUMING you are from index. html's root folder */}
      {/* That is why you see you need to add /src first before going into /assets */}
      <img src="src/assets/images.jpg" alt="alternate way to show dog image" />
    </>
  )
}

export default App