var N = parseInt(prompt("Enter N:"));
var K = parseInt(prompt("Enter K:"));

if (N <= 1 || N >= 1000000 || K <= 2 || K >= 9) {
    alert("Invalid input");
} else {
    var result = -1;

    for (var X = 0; X <= 100000; X++) {
        var num = N + X;
        var str = String(num);
        var reversed = str.split("").reverse().join("");

        if (str === reversed && num % K === 0) {
            result = X;
            break;
        }
    }

    alert(result);
}