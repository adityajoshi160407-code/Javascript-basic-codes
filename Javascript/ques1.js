var L = parseInt(prompt("Enter L:"));
var R = parseInt(prompt("Enter R:"));
var K = parseInt(prompt("Enter K:"));

if (L <= 1 || R >= 1000000 || L >= R || K <= 2 || K >= 9) {
    alert("Invalid input");
} else {
    var count = 0;

    for (var x = L; x <= R; x++) {
        if (x % K !== 0) continue;

        var digits = String(x).split("");
        var hasZero = false;
        var digitSum = 0;

        for (var i = 0; i < digits.length; i++) {
            if (digits[i] === "0") {
                hasZero = true;
                break;
            }
            digitSum += parseInt(digits[i]);
        }

        if (hasZero) continue;

        var isPrime = digitSum >= 2;
        for (var d = 2; d <= Math.sqrt(digitSum); d++) {
            if (digitSum % d === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) count++;
    }

    alert(count);
}