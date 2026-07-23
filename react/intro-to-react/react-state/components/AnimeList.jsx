// Today you guys will learn about React State
// It is a type of React Hook.
// To use it, you need yo import useState from react.
import { useState } from 'react'

function AnimeList(){
    // This is how you can create your useState variable
    // You can use the useState on the right side to set your useState variable
    const [animeList, setAnimeList] = useState([ "One Pince", "Naruto", "Bleach", "Pokemon" ])
    // Notice how you have two items inside your declaration above
    // On the left, you have your useState variable
    // On the right, you have a useState function to UPDATE the useState variable

    const [animeInput, setAnimeInput] = useState('')

    function addJujutsuKaisen(){
        setAnimeList([...animeList, 'Jujutsu Kaisen'])
    }

    function submitNewAnime(){
        console.log(animeInput)
        setAnimeList([...animeList, animeInput])
        setAnimeInput("")
    }

    return (
        <>
        {/* How you would display your date, hard-coded */}
            <ul className='list-group'>
                {/* <li>One Piece</li>
                <li>Naruto</li>
                <li>Bleach</li>
                <li>Pokemon</li> */}

                {/* Using .map() to display the useState variable */}
                {animeList.map((anime, key) => (
                    <li className='list-group-item' key={key}>{anime}</li>
                ))}
            </ul>

            {/* Now we add a form input ro allow user to type their own anime */}
            <input type="text"value={animeInput} className='form-control w-50 my-4 mx-auto' placeholder='Enter your Anime' onChange={(e) => setAnimeInput(e.target.value)}
            onKeyDown={(event) => {
                if(event.key === "Enter"){
                    event.preventDefault();
                    submitNewAnime()
                }
            }}
            />

            {/* We use the setter function from useState to update */}
            {/* The animeList variable */}
            {/* <button className='btn btn-primary d-block mx-auto my-3' onClick={() => setAnimeList([...animeList, "Jujutsu Kaisen"])}>Add Jujutsu Kaisen</button> */}
            
            {/* <button className='btn btn-primary d-block mx-auto my-3' onClick={addJujutsuKaisen}>Add Jujutsu Kaisen</button> */}

            <button className='btn btn-primary d-block mx-auto my-3' onClick={submitNewAnime}>Submit New Anime</button>



            {/* Try creating another button that "pushes" a new */}
            {/* Element in instead */}
            {/* <button className='btn btn-primary d-block mx-auto my-3' onClick={() => animeList.push("Jujutsu Kaisen")}>Add Jujutsu Kaisen with Push</button> */}
        </>
    )
}

export default AnimeList