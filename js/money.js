/* =====================================
   MONEY ENGINE
===================================== */

function addMoney(playerIndex, amount, source, note=""){

    game.players[playerIndex].money += amount;

    addHistory(

        source,

        game.players[playerIndex].name,

        amount,

        note

    );

    refreshApp();

}


function subtractMoney(playerIndex, amount, target, note=""){

    game.players[playerIndex].money -= amount;

    addHistory(

        game.players[playerIndex].name,

        target,

        amount,

        note

    );

    refreshApp();

}


function transferMoney(from,to,amount,note=""){

    game.players[from].money-=amount;

    game.players[to].money+=amount;

    addHistory(

        game.players[from].name,

        game.players[to].name,

        amount,

        note

    );

    refreshApp();

}