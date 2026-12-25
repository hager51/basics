// Task_1
function getMin(arr: number[]): number {
    let min = arr[0];
    for (let num of arr) {
        if (num < min) min = num;
    }
    return min;
}

// Task_2
function getSecondSmallest(arr: number[]): number {
    const min = getMin(arr);
    const rest = arr.filter((num) => num !== min);
    return getMin(rest);
}

// Task_3
function containsValue(arr: number[], target: number): void {
    console.log(arr.includes(target) ? "Yes" : "No");
}

// Task_4
function calculateEven(arr: number[]): number {
    let sum = 0;
    for (let num of arr) {
        if (num % 2 === 0) sum += num;
    }
    return sum;
}

// Task_5
function assignGrades(scores: number[]): void {
    let best = scores[0];
    for (let score of scores) {
        if (score > best) best = score;
    }

    for (let i = 0; i < scores.length; i++) {
        let grade = "F";
        if (scores[i] >= best - 10) grade = "A";
        else if (scores[i] >= best - 20) grade = "B";
        else if (scores[i] >= best - 30) grade = "C";
        else if (scores[i] >= best - 40) grade = "D";
        console.log(`Student ${i + 1} score is ${scores[i]} and grade is ${grade}`);
    }
}

// Task_6
function analyzeScores(scores: number[]): void {
    let sum = 0;
    for (let score of scores) sum += score;
    const average = sum / scores.length;

    let above = 0;
    let below = 0;
    let equal = 0;
    for (let score of scores) {
        if (score > average) above++;
        else if (score < average) below++;
        else equal++;
    }

    console.log(`Above average: ${above}`);
    console.log(`Below average: ${below}`);
    console.log(`Equal average: ${equal}`);
}

// Task_7
function reverseArray(arr: number[]): void {
    const reversed: number[] = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }
    console.log(reversed.join(" "));
}

// Task_8
function getDistinctNumbers(arr: number[]): void {
    const distinct: number[] = [];
    for (let num of arr) {
        if (!distinct.includes(num)) distinct.push(num);
    }
    console.log(`The number of distinct numbers is ${distinct.length}`);
    console.log(`The distinct numbers are: ${distinct.join(" ")}`);
}

// Task_9
function countGeneral(arr: number[]): void {
    const distinct: number[] = [];
    for (let num of arr) {
        if (!distinct.includes(num)) distinct.push(num);
    }
    for (let num of distinct) {
        let count = 0;
        for (let item of arr) {
            if (item === num) count++;
        }
        console.log(`${num}->${count}`);
    }
}

// Task_10
function selectionSort(arr: number[]): number[] {
    for (let i = 0; i < arr.length - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[minIndex]) minIndex = j;
        }
        const temp = arr[i];
        arr[i] = arr[minIndex];
        arr[minIndex] = temp;
    }
    return arr;
}

console.log(getMin([8, 0, 1, 5]));
console.log(getSecondSmallest([1, 9, 0, 5, 4, 2]));
containsValue([8, 0, 1, 5], 1);
console.log(calculateEven([1, 4, 2, 5, -1, 8]));
assignGrades([40, 55, 70, 58]);
analyzeScores([8, 5, 1, 3]);
reverseArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
getDistinctNumbers([1, 2, 3, 2, 1, 6, 3, 4, 5, 2]);
countGeneral([1, 2, 3, 1, 3, 6]);
console.log(selectionSort([1, 0, 3, 6, 2, 5]));
