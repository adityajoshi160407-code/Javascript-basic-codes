var current = parseInt(prompt("Enter N:"));
var seed = parseInt(prompt("Enter seed:"));

if (current <= 1 || current > 1000000 || seed <= 0 || seed >= 9) {
    alert("Invalid input");
} else {
    for (var i = 0; i < 3; i++) {
        if (current % 2 === 0) {
            current = current / 2 + seed;
        } else {
            current = current * 3 - seed;
        }
    }

    var finalNum = current;

    if (finalNum >= 100 && finalNum <= 999) {
        var middleDigit = parseInt(String(finalNum)[1]);
        if (middleDigit === seed) {
            alert("YES, " + finalNum);
        } else {
            alert("NO, " + finalNum);
        }
    } else {
        alert("NO, " + finalNum);
    }
}