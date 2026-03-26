import { LinkedList } from "./linkedList.js";

console.log("RUNNING...");
const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());

console.log("Size :", list.size() );
console.log("Head:", list.head());
console.log("Tail:", list.tail());
console.log("At index 2:", list.at(2));


list.pop();
console.log("After pop:", list.toString());

console.log("Contains cat:", list.contains("cat"));
console.log("Find snake:", list.findIndex("snake"));

list.insertAt(1, "lion", "tiger");
console.log("After insertAt:", list.toString());

list.removeAt(2);
console.log("After removeAt:", list.toString());
