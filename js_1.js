var num = prompt("Enter a number for rows and columns:");
num = parseInt(num);

for (var i = 1; i <= num; i++) {
    var line = "";
    
    for (var j = i; j < num; j++) {
        line = line + " ";
    }
    
    for (var j = 1; j <= (2 * i - 1); j++) {
        if (j == 1 || j == (2 * i - 1)) {
            line = line + "*";
        } else {
            line = line + " ";
        }
    }
    
    console.log(line);
}

for (var i = num - 1; i >= 1; i--) {
    var line = "";
    
    for (var j = num; j > i; j--) {
        line = line + " ";
    }
    
    for (var j = 1; j <= (2 * i - 1); j++) {
        if (j == 1 || j == (2 * i - 1)) {
            line = line + "*";
        } else {
            line = line + " ";
        }
    }
    
    console.log(line);
}
