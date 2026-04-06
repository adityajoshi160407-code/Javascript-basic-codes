var base = parseInt(prompt("Enter base:"));
var distance = parseInt(prompt("Enter distance:"));
var minutesLate = parseInt(prompt("Enter minutesLate:"));
var seed = parseInt(prompt("Enter seed:"));

if (base < 1 || base > 1000 || distance < 0 || distance > 100 || minutesLate < 0 || minutesLate > 120 || seed < 0 || seed > 9) {
    alert("Invalid input");
} else {
    var fare = base + 7 * distance;

    if (minutesLate > 15) {
        fare = fare + 20;
    }

    if (distance > 10) {
        fare = fare + Math.floor(0.10 * fare);
    }

    if (seed % 2 !== 0) {
        fare = fare - seed;
    } else {
        fare = fare + seed;
    }

    fare = Math.ceil(fare / 5) * 5;

    alert(fare);
}