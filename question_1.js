// Q1) Create an array of states in india.
// Remove all the names starting with vowels from the list. Use array.filter.


const states = ["maharastra", "bangalore", "asam", "goa", "gujarat", "delhi", "odisa", "kerala"];

const filteredStates = states.filter(state => {
    return !['a', 'e', 'i', 'o', 'u'].includes(state[0].toLowerCase());
});

console.log(filteredStates);

