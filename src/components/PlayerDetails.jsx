import React,{useState} from "react";

const PlayerDetails = ({winner}) => {
    const[playerX,setPlayerX]=useState({state:false,name:""});
    const[playerO,setPlayerO]=useState({state:false,name:""});
    console.log("winner",winner);
    return (
        <>
        <div className="player-details">
            <div className="player-x">
                <p>Player - X</p>
                {
                    playerX.state && playerX.name?<p className="player-name" onClick={()=>setPlayerX(prev=>({...prev,state:false}))}>{playerX.name}</p>:<input type="text" placeholder="Enter Player X" value={playerX.name}  onBlur={(e)=>setPlayerX(e.target.value?{state:true,name:e.target.value}:{})} onChange={(e)=>setPlayerX(prev=>({...prev,name:e.target.value}))}/>
                }
                
            </div>
            <div className="player-o">
                <p>Player - O</p>
                {
                    playerO.state && playerO.name?<p className="player-name"  onClick={()=>setPlayerO(prev=>({...prev,state:false}))}>{playerO.name}</p>:<input type="text" placeholder="Enter Player O" value={playerO.name}  onBlur={(e)=>setPlayerO(e.target.value?{state:true,name:e.target.value}:{})} onChange={(e)=>setPlayerO(prev=>({...prev,name:e.target.value}))}/>
                }
                
            </div>
        </div>
         <div style={{textAlign:"center"}}>
            {
                winner=="✖" ?(<h2>Winner is {playerX.name}</h2>) : ""
            }
            {
             winner=="◯" ?(<h2>Winner is {playerO.name}</h2>) : ""
            }
            {
             winner=="draw" ?(<h2>Draw</h2>) : ""
            }
             </div>
        </>
        
    );
}

export default PlayerDetails;