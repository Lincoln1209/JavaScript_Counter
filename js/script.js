let counter = document.querySelectorAll('.one')
let Arr = Array.from(counter)

Arr.map((item)=>{
    let count = 0;

    let increment = function() {
        count++
        item.innerHTML = count;
        if(count == item.dataset.number) {
        clearInterval(stop);
        }
    }

    let stop = setInterval (() => {
        increment()
    },1000/item.dataset.number)
})