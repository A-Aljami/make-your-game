const gridSpace = 30;


let fallingPiece;
let gridPieces = [];
let lineFades = [];
let gridWorkers = [];


let currentScore = 0;
let currentLevel = 0;
let linesCleard = 0;


let ticks = 0;
let updateEvery = 15;
let updateEveryCurrent = 15;
let fallSpeed = gridPieces * 0.5;
let pauseGame = false;
let gameOver = false;


const gameEdgeLeft  = 150;
const gameEdgeLRight  = 150;


const colors = [
    '#dca3ff',
    'ff90a0',
    '80ffb4',
    'ff7666',
    '70b3f5',
    'b2e77d',
    'ffd799',
];

function setup()

