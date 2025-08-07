// 연산자: 산술, 논리, 대입, 비교, 삼항, 스프레드
// Spread[...] 문법
// 1. 문자열에 spread 사용하기
const first = [..."ice"]; //[i,c,e]

// 2. 오브젝트에 spread 사용하기
const obj = { a: 1, b: 2, c: 3 };
const test = { d: 4, e: 5, ...obj, a: 100 };

const person = { name: "jeon", age: 30 };
const newPerson = { ...person, name: "kim" };

const a = { x: 1 };
const b = { y: 2 };
const point = { ...a, ...b }; // {x:1,y:2}

const name = "김예지";
const age = 22;

// obj k-v 이름 같으면 하나로 생략가능
const absent = { name, age };

//3. 배열에서 스프레드
const arr1 = [2, 4, 6];
const arr2 = [3, 4, 5];
const arr3 = [...arr1, "🎈", ...arr2]; // [2,4,6,"🎈",3,4,5]
