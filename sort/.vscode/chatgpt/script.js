// Get elements
const arrayContainer = document.getElementById("array-container");
const startBtn = document.getElementById("start-btn");
const shuffleBtn = document.getElementById("shuffle-btn");
const algorithmSelect = document.getElementById("algorithm-select");

// Create a random array
let array = [];
const arraySize = 7;
const minValue = 20;
const maxValue = 400;

// Function to generate a new random array
function generateArray() {
  array = [];
  for (let i = 0; i < arraySize; i++) {
    array.push(Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue);
  }
  renderArray();
}

// Function to render the array
function renderArray() {
  arrayContainer.innerHTML = '';
  array.forEach((value) => {
    const bar = document.createElement('div');
    bar.classList.add('bar');
    bar.style.height = `${value}px`;
    bar.style.backgroundColor = '#3498db';  // Set the default color
    arrayContainer.appendChild(bar);
  });
}

// Function to update the color of a specific bar
function updateBarColor(index, color) {
  const bars = document.querySelectorAll('.bar');
  bars[index].style.backgroundColor = color;
}

// Bubble Sort Algorithm
async function bubbleSort(arr) {
  let n = arr.length;
  let swapped;
  for (let i = 0; i < n - 1; i++) {
    swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      // Highlight the elements being compared
      updateBarColor(j, 'red');
      updateBarColor(j + 1, 'red');

      await new Promise(resolve => setTimeout(resolve, 400)); // Pause for animation

      if (arr[j] > arr[j + 1]) {
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        swapped = true;
       
      
      }

      // Reset the colors after comparison
      updateBarColor(j, '#3498db');
      updateBarColor(j + 1, '#3498db');
    }
    if (!swapped) break;
  }
  renderArray();
  startBtn.disabled = false; // Enable button after sorting
}

// Selection Sort Algorithm
async function selectionSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    updateBarColor(i, 'orange'); // Highlight the current element

    await new Promise(resolve => setTimeout(resolve, 100)); // Pause for animation

    for (let j = i + 1; j < n; j++) {
      // Highlight the elements being compared
      updateBarColor(j, 'red');

      await new Promise(resolve => setTimeout(resolve, 100)); // Pause for animation

      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }

      // Reset the color after comparison
      updateBarColor(j, '#3498db');
    }

    // Swap if minIndex is different from i
    if (minIndex !== i) {
      const temp = arr[i];
      arr[i] = arr[minIndex];
      arr[minIndex] = temp;
      renderArray();
    }

    // Reset the color of the selected element
    updateBarColor(i, '#3498db');
  }
  startBtn.disabled = false; // Enable button after sorting
}

// Insertion Sort Algorithm
async function insertionSort(arr) {
  let n = arr.length;
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;

    updateBarColor(i, 'orange'); // Highlight the key
    await new Promise(resolve => setTimeout(resolve, 100)); // Pause for animation

    while (j >= 0 && arr[j] > key) {
      updateBarColor(j, 'red'); // Highlight the current element being compared
      updateBarColor(j + 1, 'red');

      await new Promise(resolve => setTimeout(resolve, 100)); // Pause for animation

      arr[j + 1] = arr[j];
      j--;

      renderArray();

      // Reset the color after shifting
      updateBarColor(j + 1, '#3498db');
    }

    arr[j + 1] = key;
    updateBarColor(i, '#3498db'); // Reset color of the key
  }
  renderArray();
  startBtn.disabled = false; // Enable button after sorting
}

// Merge Sort Algorithm
async function mergeSort(arr, left = 0, right = arr.length - 1) {
  if (left < right) {
    const middle = Math.floor((left + right) / 2);

    await mergeSort(arr, left, middle);
    await mergeSort(arr, middle + 1, right);

    await merge(arr, left, middle, right);
    renderArray(); // Re-render after each merge
  }
}

// Helper function for merging two halves
async function merge(arr, left, middle, right) {
  const n1 = middle - left + 1;
  const n2 = right - middle;

  const leftArray = new Array(n1);
  const rightArray = new Array(n2);

  for (let i = 0; i < n1; i++) leftArray[i] = arr[left + i];
  for (let j = 0; j < n2; j++) rightArray[j] = arr[middle + 1 + j];

  let i = 0, j = 0, k = left;

  while (i < n1 && j < n2) {
    updateBarColor(left + i, 'red'); // Highlight elements being compared
    updateBarColor(middle + 1 + j, 'red');
    
    await new Promise(resolve => setTimeout(resolve, 100)); // Pause for animation

    if (leftArray[i] <= rightArray[j]) {
      arr[k] = leftArray[i];
      i++;
    } else {
      arr[k] = rightArray[j];
      j++;
    }

    renderArray(); // Re-render after each change
    updateBarColor(left + i - 1, '#3498db'); // Reset color
    updateBarColor(middle + 1 + j - 1, '#3498db'); // Reset color

    k++;
  }

  while (i < n1) {
    arr[k] = leftArray[i];
    i++;
    k++;
    renderArray();
    await new Promise(resolve => setTimeout(resolve, 100)); // Pause for animation
  }

  while (j < n2) {
    arr[k] = rightArray[j];
    j++;
    k++;
    renderArray();
    await new Promise(resolve => setTimeout(resolve, 100)); // Pause for animation
  }
  startBtn.disabled = false; // Enable button after sorting
}

// Function to determine the selected sorting algorithm
function getSortingAlgorithm() {
  const selectedAlgorithm = algorithmSelect.value;
  if (selectedAlgorithm === 'bubble') {
    return bubbleSort;
  } else if (selectedAlgorithm === 'selection') {
    return selectionSort;
  } else if (selectedAlgorithm === 'insertion') {
    return insertionSort;
  } else if (selectedAlgorithm === 'merge') {
    return mergeSort;
  }
}

// Event listeners for buttons
startBtn.addEventListener("click", function () {
  startBtn.disabled = true;
  const selectedAlgorithm = getSortingAlgorithm();
  selectedAlgorithm(array);
});

shuffleBtn.addEventListener("click", function () {
  generateArray();
});

// Initial array generation
generateArray();
