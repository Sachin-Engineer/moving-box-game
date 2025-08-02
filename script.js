const box = document.querySelector('.box')

let boxPositionX = 50;
let boxPositionY = 0;

function moveBox(direction) {
    if (direction === 'up') {
        boxPositionY += 10;
        box.style.bottom = boxPositionY + '%';
    } else if (direction === 'down') {
        boxPositionY -= 10;
        box.style.bottom = boxPositionY + '%';
    } else if (direction === 'left') {
        boxPositionX -= 5;
        box.style.left = boxPositionX + '%';
    } else if (direction === 'right') {
        boxPositionX += 5;
        box.style.left = boxPositionX + '%';
    }
}

window.addEventListener('keydown', (e) => {
    console.log(e.key)
    if(e.key === 'ArrowUp') {
        moveBox('up')
    } else if(e.key === 'ArrowDown') {
        moveBox('down')
    } else if(e.key === 'ArrowLeft') {
        moveBox('left')
    } else if(e.key === 'ArrowRight') {
        moveBox('right')
    }
})