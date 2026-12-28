const fibonacci = function(count) {
    // Check valid positive number
    if (typeof count !== 'number'
        || count <= 0 || Number.isNaN(count)) {
            return "OOPS";
        }
    // Handle first two terms (1, 1)
    const sequence = [1, 1];

    // Build sequence up to n
    for (let i = 2; i < count; i++) {
        let next = sequence[i - 1] + sequence[i - 2];
        sequence.push(next);
    }    
    // Return nth value
    return sequence[count - 1];
};

// Do not edit below this line
module.exports = fibonacci;
