import React, { useEffect, useState } from "react";
import PlayerDetails from "./PlayerDetails";
const GameScreen = () => {
    const [cellValues, setCellValue] = useState({ C1: "", C2: "", C3: "", C4: "", C5: "", C6: "", C7: "", C8: "", C9: "" });
    const { X, O } = { X: "✖", O: "◯" }
    const [toggleValue, setTOggleValue] = useState(true);
    const [winner, setWinner] = useState(null);
    let possibleWins = {
        p1: [cellValues.C1, cellValues.C2, cellValues.C3],
        p2: [cellValues.C4, cellValues.C5, cellValues.C6],
        p3: [cellValues.C7, cellValues.C8, cellValues.C9],
        p4: [cellValues.C1, cellValues.C4, cellValues.C7],
        p5: [cellValues.C2, cellValues.C5, cellValues.C8],
        p6: [cellValues.C3, cellValues.C6, cellValues.C9],
        p7: [cellValues.C1, cellValues.C5, cellValues.C9],
        p8: [cellValues.C3, cellValues.C5, cellValues.C7],
       };

    const checkWinner=(possibleWins)=>{
        for(let key in possibleWins){
            const[A,B,C]=possibleWins[key];
            if(A!=="" && A===B && B===C){
                return A;
            }
            
            Object.values(cellValues).every(value=>value!=="") && !winner && setWinner("draw");
            
        }
    }

    const resetBoard = () => {
        setCellValue({ C1: "", C2: "", C3: "", C4: "", C5: "", C6: "", C7: "", C8: "", C9: "" });
        setWinner(null);
        setTOggleValue(true);
    }

    useEffect(() => {
         const win=checkWinner(possibleWins);
            console.log("win",win);
        if(win){
            setWinner(win);
        }
        
    }, [cellValues])

    const handleCellClick = (cellId) => {
        if (cellValues[cellId] === "" && !winner) {
            setCellValue(prev => ({ ...prev, [cellId]: toggleValue ? X : O }));
            setTOggleValue(prev => !prev);
        }
    }
    return (
        <div className="game-screen">
            <PlayerDetails winner={winner}/>
            <div className="game-board">
                <table className="board">
                    <tbody>
                        <tr>
                            <td onClick={() => handleCellClick("C1")}>{cellValues.C1}</td>
                            <td onClick={() => handleCellClick("C2")}>{cellValues.C2}</td>
                            <td onClick={() => handleCellClick("C3")}>{cellValues.C3}</td>
                        </tr>
                        <tr>
                            <td onClick={() => handleCellClick("C4")}>{cellValues.C4}</td>
                            <td onClick={() => handleCellClick("C5")}>{cellValues.C5}</td>
                            <td onClick={() => handleCellClick("C6")}>{cellValues.C6}</td>
                        </tr>
                        <tr>
                            <td onClick={() => handleCellClick("C7")}>{cellValues.C7}</td>
                            <td onClick={() => handleCellClick("C8")}>{cellValues.C8}</td>
                            <td onClick={() => handleCellClick("C9")}>{cellValues.C9}</td>
                        </tr>
                    </tbody>
                </table>
                <div className="reset-btn">
                    <button onClick={resetBoard}>Reset</button>
                </div>
            </div>
        </div>
    );
}

export default GameScreen;