//let message: string = 'Hello World';
//console.log(message);
/*
function myname(s:String) {
    console.log("Hello " + s);
}
//myname("Shaka L. Robert");
*/
/*
function add(x:number, y:number) {
    return x + y;
}

console.log(add(5,9));
*/

function addList(maListe) {
    var result = 0;
    maListe.map(function (num) {
        result += num;
    });
    return result;
}
var tab = [5, 10, 20];
addList(tab);
console.log(addList(tab));
//# sourceMappingURL=myfile.js.map