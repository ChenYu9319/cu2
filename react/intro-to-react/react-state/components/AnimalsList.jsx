import { useState } from "react"

const AnimalsList = () => {
    // Your useState variables
    const [animals, setAnimals] = useState([])
    const [animalEntry, setAnimalEntry] = useState("")

    // Function to add animal into list
    const addAnimal = () => {
        console.log(animalEntry)
        setAnimals([...animals, animalEntry])
        setAnimalEntry("")
    }

    return (
        <>
            <ul>
                {animals.map((animal, key) => (
                    <li key={key}>{animal}</li>
                ))}
            </ul>
            <input type="text" value={animalEntry} onChange={(event) => setAnimalEntry(event.target.value)} />
            <button onClick={addAnimal}>Add Animal</button>
        </>
    )
}

export default AnimalsList