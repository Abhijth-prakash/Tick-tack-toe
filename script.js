let currentplayer = 'x'
let array = Array(9).fill(null)

function handleclick(el){
    const id = Number(el.id)
    array[id] = currentplayer
    el.innerHTML  = currentplayer
    currentplayer = currentplayer === "x"? "0":"x"
    el.style.backgroundColor = currentplayer === "x" ? "red" : "blue";

}