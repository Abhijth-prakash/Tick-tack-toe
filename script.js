let currentplayer = 'x'
let arr = Array(9).fill(null)

function checkwinner(){
    if(
       (arr[0] && arr[0] === arr[1] && arr[1] === arr[2]) ||
       (arr[3] && arr[3] === arr[4] && arr[4] === arr[5]) ||
       (arr[6] && arr[6] === arr[7] && arr[7] === arr[8]) ||

       (arr[0] && arr[0] === arr[3] && arr[3] === arr[6]) ||
       (arr[1] && arr[1] === arr[4] && arr[4] === arr[7]) ||
       (arr[2] && arr[2] === arr[5] && arr[5] === arr[8]) ||

       (arr[0] && arr[0] === arr[4] && arr[4] === arr[8]) ||
       (arr[2] && arr[2] === arr[4] && arr[4] === arr[6])
    ) {
        console.log(currentplayer)
    }
}
function handleclick(el){
    const id = Number(el.id)
    arr[id] = currentplayer
    el.innerHTML  = currentplayer
    el.style.backgroundColor = currentplayer === "x" ? "red" : "blue";
    checkwinner()
    currentplayer = currentplayer === "x"? "0":"x"


}