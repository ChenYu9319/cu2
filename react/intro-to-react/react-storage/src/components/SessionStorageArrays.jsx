import { useState, useEffect } from "react";
const SesssionStorageArrays = () => {
    const [fruits, setFruits] = useState([]);

    useEffect(() => {
        // If you want to store an array in sesssionStorage, you cannot store it directly.
        // You MUST convert it to JSON first, with JSON.stringify
        const fruitsArray = ['Apple', 'Banana', 'Orange']
        // sesssionStorage.setItem('fruits', fruitsArray) // <- CANNOT
        sesssionStorage.setItem('fruits', JSON.stringify(fruitsArray)) // <- CANNOT
        
        // Use JSON.parse to retrieve and decode from JSON.
        const storedFruits = JSON.parse(sesssionStorage.getItem("fruits"));
        setFruits(storedFruits)

        // If you are curious, use console.log to see what is the JSON and what happens
        // After you decode it with JSON.parse.
        console.log("Raw Fruits from sesssionStorage")
        console.log(sesssionStorage.getItem("fruits"))
        console.log(typeof(sesssionStorage.getItem("fruits")))
        console.log("After JSON.parse from sesssionStorage")
        console.log(storedFruits)
        console.log(typeof(storedFruits))

        // Removing specific item
        sesssionStorage.removeItem(fruits)
        console.log(sesssionStorage.getItem("fruits")) // <- will return null since you removed it

        // Clear all items
        sesssionStorage.clear()
    }, []);

    return (
        <ul>
            {fruits.map((fruit, index) => (
                <li key={index}>{fruit}</li>
            ))}
        </ul>
    );
};

export default SesssionStorageArrays;
