import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'
import Panel from './components/Panel'
import ScoreBoard from './components/ScoreBoard'


function App() {
  const [score, setScore] = useState(0)
  const [bestscore,setbestscore] = useState(0)
  const [list, setList] = useState([])
  const urls = ["https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExY2MyZmVuNWl0YW1jemR6bDl1Z3AyOXRnNmdyOThiZWx5ZTRrNTgyOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/UwknkMthvSbRztH1jr/giphy.gif",
    "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExaXk2NnUzM2t5cjM4cHgweWNyMjI4cnFtb3hxaWluaXA5ZGdwNG5ieiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/g3MCZNAar69Z8xyPMe/giphy.gif",
    "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExcXJlaTRuMGhiN3M3ZTExc2pvYWljZGpkODJwMWY1OTVwb3d5cXlhayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/K5m6Z0hKYY0LPJgKV5/giphy.gif",
    "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExZnhmcGxkN3kyNzNiZXlybzN0MWJ5dTJpeHo1N3cxN3IwZjNmdHNkNSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/SjxtmBS267NOU/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcGI5ZHBlanRzeW5pdXh2bzZmNzJsM29sM2tleGZmMGo5aDIzOXhwayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/q0G4hguocC4Ra/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcGI5ZHBlanRzeW5pdXh2bzZmNzJsM29sM2tleGZmMGo5aDIzOXhwayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/BLy7d40VYTx3hL7dUo/giphy.gif"
]
  const [Urls, setUrls] = useState(urls)
  const shuffle = (array) =>{
    const shuffled = [...array]
    for(let i= shuffled.length - 1; i>0; i--){
      const j = Math.floor(Math.random() * (i+1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
  };
  const handleScoreUpdate = (index)=>{
    console.log("index", index, 'list', list)
    if (list.includes(index)){
      setList([])
      if (score> bestscore){
        setbestscore(score)
      }
      setScore(0)
    }
    else{
      //shuffle(list)
      setUrls(shuffle(Urls))
      setList([...list, index])
      setScore(prevScore => prevScore+1)
    }
  } 
  return (
    <div className="main-container">
    <header className="header-section">
    <ScoreBoard score= {score} bestscore={bestscore}/>
    </header>
    <main>
      <Panel onUpdate={handleScoreUpdate} urls = {Urls}/>
      </main>
    </div>
  )
}

export default App
