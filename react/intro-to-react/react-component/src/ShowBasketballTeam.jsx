import BasketballTeam from "./props-lesson/BasketballTeam";

function ShowBasketballTeam(){
    // Using Spread Operator with Props
    const newBasketballTeam = {
        team_name: "Golden State warriors",
        team_star_player: "Stephen Curry",
        team_manager: "Mike Dunleavy Jr.",
        players: ["Draymond Green", "Brandin Podziemski", "Al Horfond", "Malevy Leons", "Jimmy Butler"]
    }

    return(
        <div>
            {/* You can use Spread Operator when you call a component */}
            <BasketballTeam {...newBasketballTeam}/>
            <BasketballTeam
            team_name="Los Angeles Lakers"
            team_star_player="LeBron James"
            team_manager="Rob Pelinka"
            players={[
                "LeBron James",
                "Luka Doncic",
                "Dalton Knecht",
                "Jake LaRavia",
                "Bronny James"
            ]} />
            <BasketballTeam
            team_name="New York Knicks"
            team_star_player="Jalen Brunson"
            team_manager="Doc Revers"
            players={[
                "Jalen Brunson",
                "Mikal Brings",
                "OG Anunoby",
                "Karl-Anthony Towns"
            ]} />
            <BasketballTeam/>
        </div>
    )
}

export default ShowBasketballTeam