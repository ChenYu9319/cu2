import BasketballPlayer from "./BasketballPlayer"

function BasketballTeam({team_name = "Unnamed Team", team_star_player = "Unnamed Player", team_manager = "Unnamed Manage", players = ["Unnamed Players"]}){
    return(
        <div>
            <h2>Team Name: {team_name}</h2>
            <h3>Star Player: {team_star_player}</h3>
            <p>Manager: {team_manager}</p>
            <h3>Players:</h3>
            {/*  .map() is for you to iterate through every element in the array */}
            {players.map((player, index) => (
                <BasketballPlayer key={index} player_name={player}/>
            ))}
            {/* In the instance above, we iterate through players */}
            {/* Reference from ShowBasketballTeam.jsx to see the players, it should be in the form of an array */}
            {/* Because it is an array, we use .map() to parse through each element */}
            {/* Each item in the array will be used as 'player' in the map() function */}
            {/* We alsi include index as the key because we are desplaying multiple BasketballPlayer components */}
            {/* Then, we use 'player' to assign to BasketballPlayer's player_name prop, so it can display the player_name in the BasketballPlayer component */}
        </div>
    )
}
// You can give default props to your component, in case no props are passed in

export default BasketballTeam