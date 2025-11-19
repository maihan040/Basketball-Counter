//
// javascript functions to be used for the basketball counter app
//

//
// global app variables
//

let homeScore = 0
let awayScore = 0

//
// functions for the app
//

// increment count
function incrementScore(team, amt = 1) {
  if (team == 'home') {
    homeScore += amt
    document.getElementById('homeScore').innerText = homeScore
  }

  if (team == 'away') {
    awayScore += amt
    document.getElementById('awayScore').innerText = awayScore
  }
}

// reset count
function resetScores() {
  homeScore = 0
  awayScore = 0
  document.getElementById('homeScore').innerText = homeScore
  document.getElementById('awayScore').innerText = homeScore
}
