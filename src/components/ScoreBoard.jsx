import { useState } from "react"

function ScoreBoard({score, bestscore}){
    return(
        <div className="scoreBoard">
            <div className="scoreItems">
        <label for="score">Score</label>
        <p>
            {score}
        </p>
        </div>
        <div className="scoreItems">
            <label for="best score">Best Score</label>
            <p>
                {bestscore}
            </p>
        </div>
        </div>
    )
}

export default ScoreBoard