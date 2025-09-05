// let incrementBtn = document. getElementById("increment")
// let count = document.getElementById("count")
// let decrementBtn = document. getElementById("decrement")

// let timer = 0 ;

// function setNamber()

          
//        {
//     timer++;

//     count.innerHTML = timer
// }

// incrementBtn.addEventListener("click", setNamber)




// function ketNamber() {


    
//    if ( timer > 0  ){
//     timer -- ;
// } 
    

// count.innerHTML = timer
    
// }




// decrementBtn.addEventListener("click",ketNamber )


// const cube = document.getElementById('cube');
// const step = 10;

// let x = 0;
// let y = 0;

// document.addEventListener('keydown', function(event) {
//     const container = document.getElementById('container');
//     const maxX = container.clientWidth - cube.clientWidth;
//     const maxY = container.clientHeight - cube.clientHeight;

//     switch (event.key) {
//         case 'ArrowUp':
//             y = Math.max(0, y - step);
//             break;
//         case 'ArrowDown':
//             y = Math.min(maxY, y + step);
//             break;
//         case 'ArrowLeft':
//             x = Math.max(0, x - step);
//             break;
//         case 'ArrowRight':
//             x = Math.min(maxX, x + step);
//             break;
//     }

//     cube.style.left = x + 'px';
//     cube.style.top = y + 'px';
// });



        const cube = document.getElementById('item');
        const step = 10;

        let x = 0;
        let y = 0;

        document.addEventListener('keydown', function(event) {
            const container = document.getElementById('container');
            const maxX = container.clientWidth - cube.clientWidth;
            const maxY = container.clientHeight - cube.clientHeight;

            switch (event.key) {
                case 'ArrowUp':
                    y = Math.max(0, y - step);
                    break;
                case 'ArrowDown':
                    y = Math.min(maxY, y + step);
                    break;
                case 'ArrowLeft':
                    x = Math.max(0, x - step);
                    break;
                case 'ArrowRight':
                    x = Math.min(maxX, x + step);
                    break;
            }

            cube.style.left = x + 'px';
            cube.style.top = y + 'px';
        });
    

