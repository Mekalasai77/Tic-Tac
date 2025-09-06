import React, { useEffect, useState } from "react";
import PlayerDetails from "./PlayerDetails";
const GameScreen = () => {
    const [cellValues, setCellValue] = useState({ C1: "", C2: "", C3: "", C4: "", C5: "", C6: "", C7: "", C8: "", C9: "" });
    const { X, O } = { X: "✖", O: "◯" }
    const [toggleValue, setTOggleValue] = useState("");
    const [winner, setWinner] = useState(null);
    const [playerX, setPlayerX] = useState({ state: false, name: "" });
    const [playerO, setPlayerO] = useState({ state: false, name: "" });
    const [startBtn, setStartBtn] = useState(true);
    const [resetBtn, setResetBtn] = useState(false);
    const [errMsg, seterrMsg] = useState({ active: false, msg: "Enter Both Player Names" })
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
    useEffect(() => {
        if (errMsg.active) {
            setTimeout(() => {
                seterrMsg(prev => ({ ...prev, active: false }))
            }, 3000)
        }
    },[errMsg.active])
    const cellHasValue = ()=>Object.values(cellValues).some(value => value !== "");
    useEffect(()=>{
        if(!cellHasValue){
            setStartBtn(true);
            setResetBtn(false);
        }
    },[cellValues])

    const checkWinner = (possibleWins) => {
        for (let key in possibleWins) {
            const [A, B, C] = possibleWins[key];
            if (A !== "" && A === B && B === C) {
                return A;
            }

            Object.values(cellValues).every(value => value !== "") && !winner && setWinner("draw");

        }
    }
    const startGame = () => {
        if (playerX.name && playerO.name) {
            setStartBtn(false);
            setResetBtn(true);
            setTOggleValue("x");
        }
        else{
            seterrMsg(prev => ({ ...prev, active: true }))
            return;
        }
    }

    const resetBoard = () => {
        setCellValue({ C1: "", C2: "", C3: "", C4: "", C5: "", C6: "", C7: "", C8: "", C9: "" });
        setWinner(null);
        setTOggleValue("");
        setStartBtn(true);
        setResetBtn(false);
    }

    useEffect(() => {
        const win = checkWinner(possibleWins);
        console.log("win", win);
        if (win) {
            setWinner(win);
        }

    }, [cellValues])

    const handleCellClick = (cellId) => {
        if (cellValues[cellId] === "" && !winner) {
            if (playerX.name && playerO.name) {
                setCellValue(prev => ({ ...prev, [cellId]: toggleValue==="x" ? X : O }));
                setTOggleValue(prev => prev === "x" ? "o" : "x");
            }
            else {
                seterrMsg(prev => ({ ...prev, active: true }))
            }

        }
    }
    return (
        <div className="game-screen">
            <PlayerDetails
                playerX={playerX}
                playerO={playerO}
                setPlayerX={setPlayerX}
                setPlayerO={setPlayerO}
                errMsg={errMsg}
                winner={winner} 
                toggleValue={toggleValue}
                />
            
            <div className="game-board" >
                <table className="board" style={{
                pointerEvents: startBtn ? "none" : "auto",
                opacity: startBtn ? "0.2" : "1"
            }}>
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
                    {
                        startBtn &&(<button onClick={startGame}>Start</button>)
                    }
                    {
                        resetBtn &&(<button onClick={resetBoard}>Reset</button>)
                    }
                   
                </div>
            </div>
        </div>
    );
}

export default GameScreen;