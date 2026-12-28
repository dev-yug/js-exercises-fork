const palindromes = function (string) {
    // The valid chars
    const alphanumerical = 'abcdefghijklmnopqrstuvwxyz0123456789'

    // Lowercase, split chars, filter valid chars, then rejoin.

    const cleaned = string
    .toLowerCase()
    .split("")
    .filter((character) => alphanumerical.includes(character))
    .join('');

    const reversed = cleaned.split('').reverse().join('')

    // Boolean    
    return cleaned === reversed;
};

// Do not edit below this line
module.exports = palindromes;
