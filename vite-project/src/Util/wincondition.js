export const winCondition = (gameboard) =>{
    for(let i=0 ; i<3 ; i++){
        if(gameboard[i][0] && gameboard[i][0] == gameboard[i][1] && gameboard[i][0] == gameboard[i][2]){
            return gameboard[i][0]
        }
    }

    for(let j=0 ; j<3 ; j++){
        if(gameboard[0][j] && gameboard[0][j] == gameboard[1][j] && gameboard[0][j] == gameboard[2][j]){
            return gameboard[0][j]
        }
    }

    if(gameboard[1][1]){
        if(gameboard[1][1] === gameboard[0][0] && gameboard[1][1] == gameboard[2][2]){
            return gameboard[1][1]
        }
        if(gameboard[1][1] === gameboard[0][2] && gameboard[1][1] == gameboard[2][0]){
            return gameboard[1][1]
        }
    }
}

export default winCondition