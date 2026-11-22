let names = ['Nancy','Blessing','Jorge','Svetlana','Bob'];

const namesB = names.filter((name) => {
    return name.charAt(0).toLowerCase() === 'b';
});

console.log(namesB);

const namesLength = names.map((name) => {
    return name.length;
});

console.log(namesLength);

const namesReduce = names.reduce((total, name) => {
    return total + name.length
}, 0);

console.log(namesReduce / names.length);