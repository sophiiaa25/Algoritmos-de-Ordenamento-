// Função para converter a string de entrada em um array de números
function parseInput(input) {
    return input.split(',').map(num => parseInt(num.trim())).filter(num => !isNaN(num));
}

// Função para exibir os resultados
function displayResults(original, sorted) {
    document.getElementById('originalList').textContent = original.join(', ');
    document.getElementById('sortedList').textContent = sorted.join(', ');
}

// Bubble Sort
function bubbleSort(arr) {
    const array = [...arr]; // Cria uma cópia para não modificar o original
    const n = array.length;
    
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (array[j] > array[j + 1]) {
                // Troca os elementos
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
            }
        }
    }
    
    return array;
}

// Selection Sort
function selectionSort(arr) {
    const array = [...arr]; // Cria uma cópia para não modificar o original
    const n = array.length;
    
    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;
        
        // Encontra o índice do menor elemento no subarray não ordenado
        for (let j = i + 1; j < n; j++) {
            if (array[j] < array[minIndex]) {
                minIndex = j;
            }
        }
        
        // Troca o elemento atual com o menor encontrado
        if (minIndex !== i) {
            [array[i], array[minIndex]] = [array[minIndex], array[i]];
        }
    }
    
    return array;
}

// Insertion Sort
function insertionSort(arr) {
    const array = [...arr]; // Cria uma cópia para não modificar o original
    const n = array.length;
    
    for (let i = 1; i < n; i++) {
        let current = array[i];
        let j = i - 1;
        
        // Move os elementos maiores que o atual para a direita
        while (j >= 0 && array[j] > current) {
            array[j + 1] = array[j];
            j--;
        }
        
        // Insere o elemento atual na posição correta
        array[j + 1] = current;
    }
    
    return array;
}

// Merge Sort
function mergeSort(arr) {
    if (arr.length <= 1) {
        return arr;
    }
    
    const middle = Math.floor(arr.length / 2);
    const left = arr.slice(0, middle);
    const right = arr.slice(middle);
    
    return merge(mergeSort(left), mergeSort(right));
}

function merge(left, right) {
    let result = [];
    let leftIndex = 0;
    let rightIndex = 0;
    
    // Combina os arrays ordenados
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] < right[rightIndex]) {
            result.push(left[leftIndex]);
            leftIndex++;
        } else {
            result.push(right[rightIndex]);
            rightIndex++;
        }
    }
    
    // Adiciona os elementos restantes
    return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
}

// Event listeners para os botões
document.getElementById('bubbleSortBtn').addEventListener('click', function() {
    const input = document.getElementById('numbers').value;
    const numbers = parseInput(input);
    
    if (numbers.length === 0) {
        alert('Por favor, digite números válidos separados por vírgula.');
        return;
    }
    
    const sorted = bubbleSort(numbers);
    displayResults(numbers, sorted);
});

document.getElementById('selectionSortBtn').addEventListener('click', function() {
    const input = document.getElementById('numbers').value;
    const numbers = parseInput(input);
    
    if (numbers.length === 0) {
        alert('Por favor, digite números válidos separados por vírgula.');
        return;
    }
    
    const sorted = selectionSort(numbers);
    displayResults(numbers, sorted);
});

document.getElementById('insertionSortBtn').addEventListener('click', function() {
    const input = document.getElementById('numbers').value;
    const numbers = parseInput(input);
    
    if (numbers.length === 0) {
        alert('Por favor, digite números válidos separados por vírgula.');
        return;
    }
    
    const sorted = insertionSort(numbers);
    displayResults(numbers, sorted);
});

document.getElementById('mergeSortBtn').addEventListener('click', function() {
    const input = document.getElementById('numbers').value;
    const numbers = parseInput(input);
    
    if (numbers.length === 0) {
        alert('Por favor, digite números válidos separados por vírgula.');
        return;
    }
    
    const sorted = mergeSort(numbers);
    displayResults(numbers, sorted);
});