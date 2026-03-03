const arrayContainer = document.getElementById('array-container');
const sortButton = document.getElementById('sort-button');

// Generate random array
let array = Array.from({ length: 10 }, () => Math.floor(Math.random() * 300));

function drawArray() {
    arrayContainer.innerHTML = '';
    array.forEach(value => {
        const bar = document.createElement('div');
        bar.classList.add('bar');
        bar.style.height = `${value}px`;
        arrayContainer.appendChild(bar);
    });
}

async function bubbleSort() {
    const bars = document.querySelectorAll('.bar');
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - 1 - i; j++) {
            bars[j].style.backgroundColor = 'red';
            bars[j + 1].style.backgroundColor = 'red';
            await new Promise(resolve => setTimeout(resolve, 100));

            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                drawArray();
                // Update bars after swapping
                const updatedBars = document.querySelectorAll('.bar');
                updatedBars[j].style.backgroundColor = 'red';
                updatedBars[j + 1].style.backgroundColor = 'red';
            }
            bars[j].style.backgroundColor = 'teal';
            bars[j + 1].style.backgroundColor = 'teal';
        }
    }
}

sortButton.addEventListener('click', async () => {
    await bubbleSort();
});

drawArray();
