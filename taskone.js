const heights2 = [167, 190, 120, 165, 137];
function smallestOne(numbers){
    let lowest=numbers[0]
    for(const number of numbers){
        if(number < lowest){
            lowest= number;

        }
    }
    return lowest;
}
const smallOne=smallestOne(heights2)
console.log(smallOne)