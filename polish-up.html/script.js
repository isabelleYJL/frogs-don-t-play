let players = [

]

let pot = 0;



//updates player information.
function renderPlayers() {
    players.forEach(function (player, index) {
        html = ""
        const seatDiv = document.getElementById("seat-" + player["id"]);
        //determie who is in play to disable non-players
        let inPlay = player["inPlay"] === false ? "not-in-play" : "";
        //the current player has disticnt background/image

        html += "<div class = 'player-info'>";
        html += "<div class = 'player-nametag'>" + player["name"] + "</div>";
        html += "<div class = 'player-chips'>" + player["chips"] + "</div>";
        html += "</div>";

        let label = player["lastAction"] === "fold" ? "fold" : player["bet"];
        html += "<div class = 'action-label'>" + label + "</div>"

        seatDiv.innerHTML = html;
    })
}

//let isPlayerGo = player["id"] === currentPlayerId ? "player-playing" : "";
//new div added to store "meta data", who is in play and who is currently playing
//        html += "<div class = 'player-meta " + inPlay + " " + isPlayerGo + "'>"

//clean way to generate seats
function renderSeating() {
    let html = ""
    for (let i = 1; i <= 8; i++) {
        html += "<div class = 'seat' id = 'seat-" + i + "'>"
        html += "<button class = 'add-player-button' onClick = 'openPlayerWindow(" + i + ")'></button>"
        html += "</div>"
    }
    document.getElementById("seating").innerHTML = html
}

let currentEditingSeat = null

function openPlayerWindow(seatNumber) {
    currentEditingSeat = seatNumber;
    document.getElementById("player-info-window").classList.add("open");
}

function closePlayerWindow() {
    document.getElementById("player-info-window").classList.remove("open");
}

function confirmAddPlayer() {
    const playerName = document.getElementById("player-name").value.trim();
    const playerChips = document.getElementById("player-chips").value.trim();
    console.log(playerName, playerChips)

    if (playerName === "" || playerChips <= 0) {
        return;
    }
    players[currentEditingSeat - 1] = {
        "id": currentEditingSeat,
        "name": playerName,
        "chips": playerChips,
        "bet": 0,
        "inPlay": true,
        "isAllIn": false,
        "lastAction": "",
        "totalContribution": 0
    }

    console.log(players)
    renderPlayers();
    closePlayerWindow();
}

function addPlayerToSeat(currentEditingSeat, name, chips) {
    players
}

renderSeating();