import React,{useState} from "react";

const PlayerDetails = ({
    winner,
    playerX,
    playerO,
    setPlayerX,
    setPlayerO,
    errMsg,
    toggleValue
}) => {
    console.log("winner",winner);
    return (
        <>
        <div className="player-details">
            <div className='player-x'>
                <p>Player - X</p>
                <input className={toggleValue==="x"?"border-blinker":""} style={{border:toggleValue==="x"?"1px solid white":"",borderBottom:toggleValue==="x"?"1px solid white":"1px solid white"}} value={playerX.name} onChange={(e)=>setPlayerX(prev=>({...prev,name:e.target.value}))}/>
                
            </div>
            <div className="player-o">
                <p>Player - O</p>
                <input className={toggleValue==="o"?"border-blinker":""} style={{border:toggleValue==="o"?"1px solid white":"",borderBottom:toggleValue==="o"?"1px solid white":"1px solid white"}}  value={playerO.name} onChange={(e)=>setPlayerO(prev=>({...prev,name:e.target.value}))}/>
                
            </div>
        </div>
         <div className="msg-section" style={{textAlign:"center",height:"30px"}}>
            {
            winner=="✖" ?(<h2>Winner is {playerX.name}</h2>) : ""
            }
            {
             winner=="◯" ?(<h2>Winner is {playerO.name}</h2>) : ""
            }
            {
             winner=="draw" ?(<h2>Draw</h2>) : ""
            }
            {
                errMsg.active&&(<h2>{errMsg.msg}</h2>)
            }
             </div>
        </>
        
    );
}

export default PlayerDetails;