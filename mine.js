const SIZE = 10, MINES = 10;
let board = [], flag=0, gameOver = false , firstClick = true;
const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const msgElement = document.getElementById('msg');

const colors = ['', 'text-blue-600','text-green-600','text-red-600','text-purple-600','text-red-900','text-teal-600','text-black','text-gray-600']

function init(){
    boardElement.innerHTML = '';
    board = Array.from({length: SIZE},
    () => Array.from({length:SIZE},
    () => ({mine:false,rev:false,flag:false})
    )
    )
    flage = 0;
    gameOver = false;
    firstClick = true;
    statusElement.innerText = '🚩 ${MINES}';
    msgElement.innerText = '';

    for(let r = 0;r < SIZE; r++){
        for (let c = 0; c < SIZE;c++){
            const cell=document.createElement('div');
            cell.className = 'w-8 h-8 sm:w-10 sm:h-10 bg-gray-200 flex items-center justify-center font-bold text-lg '
            cell.oncontextmenu = (e) => {
                e.preventDefault();
                toggleFlag(r,c,cell);
            };
            cell.onclick = () => clickCell(r,cell);
            boardElement.appendChild(cell);
        }
    }
}

function toggleFlag(r,c,cell){

}

init();