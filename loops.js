import { products } from "./mock.js"

// 1	Find the total price of all products. for, forEach, while, for of, for in, reduce
const que1UsingFor = (products) => {
    let total = 0;
    for (let i = 0; i < products.length; i++) total += products[i].price; return total;
}

const que1UsingForEach = (products) => {
    let total = 0;
    products.forEach(products => { total += products.price });
    return total
}

const que1UsingWhile = (products) => {
        var total = 0
        let i = 0;
        while (i < products.length) {
            total = total + products[i].price;
            i++;
        }
        return total;
    }

const que1UsingForOf = (products) => {
    var total = 0;
    for (let product of products) total += product.price; return total;
}

const que1UsingForIn = (products) => {
    var total = 0;
    for (let key in products) total += products[key].price; return total;
}

const que1UsingReduce = (products) => {
    const totalprice = products.reduce((acc, product) => { return acc + product.price }, 0);
    return totalprice
}
//console.log(que1UsingFor(products))

// 2 List the names of all products. (for, for of, for in, map, forEach, while)
const que2UsingFor = (products) => {
    for (let i = 0; i < products.length; i++) 
        return 'name of product:', products[i].name;
}

const que2UsingForOf = (products) => {
    for (let product of products) return product.name
}

const que2UsingForIn = (products) => {
    for (let key in products) 
        return products[key].name
}

const que2UsingMap = (products) => {
    return products.map(product => product.name)

}

const que2UsingForEach = (products) => {
    products.forEach(product => {
        return product.name
    });
}

const que2UsingWhile = (products) => {
    let i = 0;
    while (i < products.length) {
        let p= products[i].name;
        i++;
    }
    return p
}
//console.log(que2UsingFor(products))

// 3	Count how many products are in stock. (filter, forEach, for, for of, for in, while)

const que3UsingFilter=(products)=>{
    let instock = products.filter((product) => product.inStock)
    return instock.length
}

const que3UsingForEach=(products)=>{
    let count = 0
    products.forEach(product => {
        if (product.inStock) count++
    });
    return count
}

const que3UsingFor=(products)=>{
    for (var i = 0; i < products.length; i++) {
        if (products[i].inStock) count++;
    }
    return count;

}

const que3UsingForOf=(products)=>{
    for (const product of products) {
        if (product.inStock)
            count++
    }
}

const que3UsingForIn=(products)=>{
    for (const index in products){
        if (products[index].inStock)
            count++
    }
    return count
}

const que3UsingWhile=(products)=>{
    let i = 0
    while (i < products.length) {
        if (products[i].inStock === true) count++; i++;
    }
    return count;
}
// console.log(que3UsingWhile(products))

// 4	Find the product with the highest price. (Math.max and map, for, for of, while, for in, while, forEach, )
const que4Usingmap=(products)=>{
    let prices = products.map(product => product.price)
    const maxprice = Math.max(...prices);
    return maxprice;
}

const que4UsingFor=(products)=>{
    let max = products[0];
    for (let i = 1; i < products.length; i++) {
        if (products[i].price > max.price) {
            max = products[i];
        }
    }
    return max;
}

const que4UsingForOf=(products)=>{
    let max = products[0]
    for (const product of products) {
        if (product.price > max.price)
            max = product
    }
    return max
}

const que4UsingForIn=(products)=>{
    let max = products[0]
    for (const index in products) {
        if (product[index] > max.price)
            max = product[index]
    }
    return max;
}

const que4UsingForEach=(products)=>{
    products.forEach(product => {
        if (product.price > max.price) {
            max = product;
        }
    });
    return max
}
// console.log(que4UsingForEach(products))

// 5	Find the product with the lowest price.(Math.max and map, for, for of, while, for in, forEach, )




// 6	List all products in the "Electronics" category.(map, for, for of, while, for in, forEach, ))
// 7	Calculate the average price of all products.(for,for in,for of,while, math.avg and map,reduce )
const que7UsingFor = (products) => {
    let total = 0;
    for (let i = 0; i < products.length; i++) {
        total += products[i].price;
    }
    return total / products.length;
}

const que7UsingForEach = (products) => {
    let total = 0
    products.forEach(p => { total += p.price; });
    return total / products.length
}

const que7UsingForWhile = (products) => {
    let i = 0;
    let sum = 0;
    while (i < products.length) {
        sum += products[i].price;
        i++;
    }
    return sum / products.length;
}

const que7UsingForOf = (products) => {
    let sum = 0
    for (let product of products) {
        sum += product.price;
    }
    return sum / products.length;
}

const que7UsingForIn = (products) => {
    let sum = 0;
    for (let index in products) {
        sum += products[index].price
    }
    return sum / products.length
}

const que7UsingReduce = (products) => {
    const prices = products.map(p => p.price);
    const totalSum = prices.reduce((acc, currentval) => acc + currentval, 0);
    return totalSum / products.length;
}
//console.log(que7UsingReduce(products))

// 8 Find the name of the product with the ID of 3.
const que8UsingFor = (products) => {
    let result = []
    for (let i = 0; i < products.length; i++)
        if (products[i].id === 3) result.push(products[i].name)
    return result;
}

const que8UsingForEach = (products) => {
    let result = []
    products.forEach(product => {
        if (product.id === 3)
            result.push(product.name)
    })
    return result
}

const que8UsingForWhile = (products) => {
    let result = []
    let i = 0;
    while (i < products.length) {
        if (products[i].id === 3) result.push(products[i].name)
        i++;
    }
    return result;
}

const que8UsingForOf = (products) => {
    let result = []
    for (let product of products)
        if (product.id === 3) result.push(product.name)
    return result;
}

const que8UsingForIn = (products) => {
    let result = []
    for (let index in products)
        if (products[index].id === 3) result.push(product[index].name)
    return result;
}

const que8Usingfilter = (products) => {
    return products.filter(product => product.id === 3).map(product => product.name)
}

//console.log(que8Usingfilter(products))

// 9 List all products that are not in stock.
const que9UsingFor = (products) => {
    let result = []
    for (let i = 0; i < products.length; i++) {
        if (products[i].instock === false)
            result.push(products[i])
    }
    return result
}

const que9UsingForEach = (products) => {
    let result = []
    products.forEach(product => { if (product.instock === false) result.push(product) });
    return result
}

const que9UsingForWhile = (products) => {
    let result = []
    let i = 0
    while (i < products.length) {
        if (products[i].instock === false)
            result.push(products[i])
        i++;
    }
    return result
}

const que9UsingForOf = (products) => {
    let result = []
    for (let product of products) {
        if (product.instock === false)
            result.push(product)
    }
    return result
}

const que9UsingForIn = (products) => {
    let result = []
    for (let index in products) {
        if (products[index].instock === false)
            result.push(products[index])
    }
    return result
}

const que9Usingfilter = (products) => {
    return products.filter(product => product.instock === false)
}
//console.log(que9Usingfilter(products))

// 10	Find the total price of all products in the "Stationery" category.
const que10UsingFor = (products) => {
    let sum = 0
    for (let i = 0; i < products.length; i++) {
        if (products[i].category == 'Stationery') {
            sum += products[i].price
        }
    }
    return sum
}

const que10UsingForEach = (products) => {
    let sum = 0
    products.forEach(product => {
        if (product.category == 'Stationery') {
            sum += product.price
        }
    })
    return sum
}

const que10UsingForWhile = (products) => {
    let sum = 0
    let i = 0
    while (i < products.length) {
        if (products[i].category == 'Stationery') {
            sum += products[i].price
        }
        i++
    }
    return sum
}

const que10UsingForOf = (products) => {
    let sum = 0
    for (let product of products) {
        if (product.category == 'Stationery') {
            sum += product.price
        }
    }
    return sum
}

const que10UsingForIn = (products) => {
    let sum = 0
    for (let index in products) {
        if (products[index].category == 'Stationery') {
            sum += products[index].price
        }
    }
    return sum
}

const que10Usingfilter = (products) => {
    return products.filter(product => product.category === 'Stationery')
        .reduce((sum, product) => sum + product.price, 0);
}

//console.log(que10Usingfilter(products))

// 11	List the names of all products with a price greater than $20.
const que11UsingFor = (products) => {
    let result = []
    for (let i = 0; i < products.length; i++) {
        if (products[i].price > 20) {
            result.push(products[i].name)
        }
    }
    return result
}

const que11UsingForof = (products) => {
    let result = []
    for (let product of products) {
        if (product.price > 20) {
            result.push(product.name);
        }
    }
    return result
}

const que11UsingForin = (products) => {
    let result = []
    for (let index in products) {
        if (products[index].price > 20) {
            result.push(products[index].name);
        }
    }
    return result
}

const que11Usingwhile = (products) => {
    let result = []
    let i = 0;
    while (i < products.length) {
        if (products[i].price > 20) {
            result.push(products[i].name)
        }
        i++;
    }
    return result
}

const que11Usingfilter = (products) => {
    return products.filter(p => p.price > 20).map(p => p.name);
}
const que11Usingforeach = (products) => {
    let result = []
    products.forEach(p => {
        if (p.price > 20) {
            result.push(p.name);
        }
    });
    return result
}
//console.log(que11Usingforeach(products))

// 12	Check if a product with the name "Notebook" exists.
const que12UsingFor = (products) => {
    for (let i = 0; i < products.length; i++) {
        if (products[i].name === 'Notebook')
            return true
    }
    return false
}

const que12UsingForof = (products) => {
    for (const product of products) {
        if (product.name === 'Notebook') {
            return true;
        }
    }
    return false;
};

const que12UsingForin = (products) => {
    for (const product in products) {
        if (products[product].name === 'Notebook1')
            return true;
    }
    return false;
}

const que12Usingwhile = (products) => {
    let i = 0
    while (i < products.length) {
        if (products[i].name === 'Notebook')
            return true;
        i++;
    }
    return false;
}

const que12Usingfilter = (products) => {
    return products.some(product => product.name === 'Notebook')
}

const que12Usingforeach = (products) => {
    let found = false;
    products.forEach(product => {
        if (product.name === 'Notebook') {
            found = true;
        }
    });
    return found;

}
//console.log(que12Usingforeach(products))

// 13	Find the ID of the product named "Wireless Mouse".
const que13UsingFor = (products) => {
    for (let i = 0; i < products.length; i++) {
        if (products[i].name === 'Wireless Mouse') {
            return products[i].id;
        }
    }
}

const que13UsingForof = (products) => {
    for (const product of products) {
        if (product.name === 'Wireless Mouse') {
            return product.id;
        }
    }
};

const que13UsingForin = (products) => {
    for (const index in products) {
        if (products[index].name === 'Wireless Mouse') {
            return products[index].id;
        }
    }
}

const que13Usingwhile = (products) => {
    let i = 0;
    while (i < products.length) {
        if (products[i].name === 'Wireless Mouse') {
            return products[i].id;
        }
        i++;
    }
}

const que13Usingforeach = (products) => {
    let foundId;
    products.forEach(product => {
        if (product.name === 'Wireless Mouse') {
            foundId = product.id;
        }
    });
    return foundId;
}

const que13UsingFind = (products) => {
    const product = products.find(p => p.name === 'Wireless Mouse');
    return product ? product.id : 'id not available';
};

//console.log(que13UsingFind(products))

// 14	Count how many products belong to the "Kitchen" category.
const que14UsingFor = (products) => {
    let count = 0;
    for (let i = 0; i < products.length; i++) {
        if (products[i].category === "Kitchen") {
            count++;
        }
    }
    return count;
};

const que14UsingForof = (products) => {
    let count = 0;
    for (const product of products) {
        if (product.category === "Kitchen") {
            count++;
        }
    }
    return count;
};

const que14UsingForin = (products) => {
    let count = 0;
    for (const index in products) {
        if (products[index].category === "Kitchen") {
            count++;
        }
    }
    return count;
};

const que14Usingwhile = (products) => {
    let count = 0;
    let i = 0;
    while (i < products.length) {
        if (products[i].category === "Kitchen") {
            count++;
        }
        i++;
    }
    return count;
};

const que14Usingfilter = (products) => {
    return products.filter(product => product.category === "Kitchen").length;
};

const que14Usingforeach = (products) => {
    let count = 0;
    products.forEach(product => {
        if (product.category === "Kitchen") {
            count++;
        }
    });
    return count;
};

const que14UsingReduce = (products) => {
    return products.reduce((count, product) => {
        return product.category === "Kitchen" ? count + 1 : count;
    }, 0);
};
//console.log(que14UsingReduce(products))

// 15	List all products in ascending order of price.
const que15UsingFor = (products) => {
    const ascprice = [];
    for (let i = 0; i < products.length; i++) {
        ascprice.push(products[i]);
    }
    descprice.sort((a, b) => a.price - b.price);
    return descprice;
};

const que15UsingForIn = (products) => {
    const ascprice = [];
    for (let index in products) {
        ascprice.push(products[index]);
    }
    ascprice.sort((a, b) => a.price - b.price);
    return ascprice;
};

const que15UsingForOf = (products) => {
    const ascprice = [];
    for (let product of products) {
        ascprice.push(product);
    }
    ascprice.sort((a, b) => a.price - b.price);
    return ascprice;
};

const que15UsingWhile = (products) => {
    const ascprice = [];
    let i = 0;
    while (i < products.length) {
        ascprice.push(products[i]);
        i++;
    }
    ascprice.sort((a, b) => a.price - b.price);
    return ascprice;
};

const que15UsingForEach = (products) => {
    const ascprice = [];
    products.forEach(product => ascprice.push(product));
    return ascprice.sort((a, b) => a.price - b.price);
};

const que15UsingMap = (products) => {
    const ascprice = products.map(p => p); // shallow copy
    return ascprice.sort((a, b) => a.price - b.price);
};

const que15UsingReduce = (products) => {
    const ascprice = products.reduce((acc, product) => {
        acc.push(product);
        return acc
    }, []);
    return ascprice.sort((a, b) => a.price - b.price);
};

//console.log(que15UsingReduce(products))

// 16	List all products in descending order of price.
const que16UsingFor = (products) => {
    const descprice = [];
    for (let i = 0; i < products.length; i++) {
        descprice.push(products[i]);
    }
    descprice.sort((a, b) => b.price - a.price);
    return descprice;
};

const que16UsingForIn = (products) => {
    const descprice = [];
    for (let index in products) {
        descprice.push(products[index]);
    }
    descprice.sort((a, b) => b.price - a.price);
    return descprice;
};

const que16UsingForOf = (products) => {
    const descprice = [];
    for (let product of products) {
        descprice.push(product);
    }
    descprice.sort((a, b) => b.price - a.price);
    return descprice;
};

const que16UsingWhile = (products) => {
    const descprice = [];
    let i = 0;
    while (i < products.length) {
        descprice.push(products[i]);
        i++;
    }
    descprice.sort((a, b) => b.price - a.price);
    return descprice;
};

const que16UsingForEach = (products) => {
    const descprice = [];
    products.forEach(product => descprice.push(product));
    return descprice.sort((a, b) => b.price - a.price);
};

const que16UsingMap = (products) => {
    const descprice = products.map(p => p); // shallow copy
    return descprice.sort((a, b) => b.price - a.price);
};

const que16UsingReduce = (products) => {
    const descprice = products.reduce((acc, product) => {
        acc.push(product);
        return acc
    }, []);
    return descprice.sort((a, b) => b.price - a.price);
};

//console.log(que16UsingReduce(products))
// 17	Find the name and price of the product with the lowest price.
const que17UsingFor = (products) => {
    let lowprice = products[0];
    for (let i = 1; i < products.length; i++) {
        if (products[i].price < lowprice.price) lowprice = products[i];
    }
    return { name: lowprice.name, price: lowprice.price }
};

const que17UsingForIn = (products) => {
    let lowprice = products[0];
    for (let index in products) {
        if (products[index].price < min.price) {
            lowprice = products[index];
        }
    }
    return { name: lowprice.name, price: lowprice.price };
};
const que17UsingForOf = (products) => {
    let lowprice = products[0];
    for (let product of products) {
        if (product.price < lowprice.price) {
            lowprice = product;
        }
    }
    return { name: lowprice.name, price: lowprice.price };
};

const que17UsingWhile = (products) => {
    let i = 1;
    let lowprice = products[0];
    while (i < products.length) {
        if (products[i].price < lowprice.price) {
            lowprice = products[i];
        }
        i++;
    }
    return { name: lowprice.name, price: lowprice.price };
};

const que17UsingForEach = (products) => {
    let lowprice = products[0];
    products.forEach(product => {
        if (product.price < lowprice.price) {
            lowprice = product;
        }
    });
    return { name: lowprice.name, price: lowprice.price };
};

const que17UsingReduce = (products) => {
    const lowprice = products.reduce((acc, product) => product.price < acc.price ? product : acc, products[0]);
    return { name: lowprice.name, price: lowprice.price };
};

//console.log(que17UsingReduce(products))
// 18	Find the name and price of the product with the highest price.
const que18UsingFor = (products) => {
    let maxprice = products[0];
    for (let i = 1; i < products.length; i++) {
        if (products[i].price > maxprice.price) {
            maxprice = products[i];
        }
    }
    return { name: maxprice.name, price: maxprice.price };
};

const que18UsingForIn = (products) => {
    let maxprice = products[0];
    for (let index in products) {
        if (products[index].price > maxprice.price) {
            maxprice = products[index];
        }
    }
    return { name: maxprice.name, price: maxprice.price };
};

const que18UsingForOf = (products) => {
    let maxprice = products[0];
    for (const product of products) {
        if (product.price > maxprice.price) {
            maxprice = product;
        }
    }
    return { name: maxprice.name, price: maxprice.price };
};

const que18UsingWhile = (products) => {
    let i = 1;
    let maxprice = products[0];
    while (i < products.length) {
        if (products[i].price > maxprice.price) {
            maxprice = products[i];
        }
        i++;
    }
    return { name: maxprice.name, price: maxprice.price };
};

const que18UsingForEach = (products) => {
    let maxprice = products[0];
    products.forEach(product => {
        if (product.price > maxprice.price) {
            maxprice = product;
        }
    });
    return { name: maxprice.name, price: maxprice.price };
};

const que18UsingMap = (products) => {
    const prices = products.map(p => p.price);
    const maxValue = Math.max(...prices);
    const maxprice = products.find(p => p.price === maxValue);
    return { name: maxprice.name, price: maxprice.price };
};

const que18UsingReduce = (products) => {
    const maxprice = products.reduce((acc, currval) => currval.price > acc.price ? currval : acc, products[0]);
    return { name: maxprice.name, price: maxprice.price };
};

//console.log(que18UsingReduce(products))

// 19	Check if all products are in stock.
const que19UsingFor = (products) => {
    let instock = true;
    for (let i = 0; i < products.length; i++) {
        if (!products[i].instock) {
            instock = false;
            break;
        }
    }
    return instock;
};

const que19UsingForIn = (products) => {
    let instock = true;
    for (let index in products) {
        if (!products[index].instock) {
            instock = false;
            break;
        }
    }
    return instock;
};

const que19UsingForOf = (products) => {
    let instock = true;
    for (const product of products) {
        if (!product.instock) {
            instock = false;
            break;
        }
    }
    return instock;
};

const que19UsingWhile = (products) => {
    let instock = true;
    let i = 0;
    while (i < products.length) {
        if (!products[i].instock) {
            instock = false;
            break;
        }
        i++;
    }
    return instock;
};

const que19UsingFilter = (products) => {
    const outOfStock = products.filter(p => !p.instock);
    const instock = outOfStock.length === 0;
    return instock;
};

const que19UsingForEach = (products) => {
    let instock = true;
    products.forEach(product => {
        if (!product.instock) {
            instock = false;
        }
    });
    return instock;
};

const que19UsingMap = (products) => {
    const instockArr = products.map(p => p.instock);
    const instock = instockArr.every(val => val === true);
    return instock;
};

const que19UsingReduce = (products) => {
    const instock = products.reduce((acc, curr) => acc && curr.instock, true);
    return instock;
};

//console.log(que19UsingForOf(products))

// 20	Calculate the total number of unique categories.

const que20UsingFor = (products) => {
    let unique = [];
    for (let i = 0; i < products.length; i++) {
        if (!unique.includes(products[i].category)) {
            unique.push(products[i].category);
        }
    }
    return unique.length;
};

const que20UsingForIn = (products) => {
    let unique = [];
    for (let i in products) {
        if (!unique.includes(products[i].category)) {
            unique.push(products[i].category);
        }
    }
    return unique.length;
};

const que20UsingForOf = (products) => {
    let unique = [];
    for (const product of products) {
        if (!unique.includes(product.category)) {
            unique.push(product.category);
        }
    }
    return unique.length;
};

const que20UsingWhile = (products) => {
    let unique = [];
    let i = 0;
    while (i < products.length) {
        if (!unique.includes(products[i].category)) {
            unique.push(products[i].category);
        }
        i++;
    }
    return unique.length;
};

const que20UsingForEach = (products) => {
    let unique = [];
    products.forEach(product => {
        if (!unique.includes(product.category)) {
            unique.push(product.category);
        }
    });
    return unique.length;
};

const que20UsingMap = (products) => {
    let categories = products.map(p => p.category);
    let unique = [...new Set(categories)];
    return unique.length;
};

const que20UsingReduce = (products) => {
    let unique = products.reduce((acc, product) => {
        if (!acc.includes(product.category)) {
            acc.push(product.category);
        }
        return acc;
    }, []);
    return unique.length;
};
//console.log(que20UsingForIn(products));

// 21	Group products by category.

const que21UsingFor = (products) => {
    let groupcat = [];
    for (let i = 0; i < products.length; i++) {
        let category = products[i].category;
        if (!groupcat[category]) {
            groupcat[category] = [];
        }
        groupcat[category].push(products[i]);
    }
    return groupcat;
};

const que21UsingForOf = (products) => {
    let groupcat = [];
    for (const product of products) {
        if (!groupcat[product.category]) {
            groupcat[product.category] = [];
        }
        groupcat[product.category].push(product);
    }
    return groupcat;
};

const que21UsingWhile = (products) => {
    let groupcat = [];
    let i = 0;
    while (i < products.length) {
        let category = products[i].category;
        if (!groupcat[category]) {
            groupcat[category] = [];
        }
        groupcat[category].push(products[i]);
        i++;
    }
    return groupcat;
};

const que21UsingForEach = (products) => {
    let groupcat = {};
    products.forEach(product => {
        if (!groupcat[product.category]) {
            groupcat[product.category] = [];
        }
        groupcat[product.category].push(product);
    });
    return groupcat;
};

//console.log(que21UsingForEach(products));

// 22	Find the product with the longest name.
const que22UsingForEach = (products) => {
    let longname = "";
    products.forEach(product => {
        if (product.name.length > longname.length) {
            longname = product.name;
        }
    });
    return longname;
};

const que22UsingFor = (products) => {
    let longname = "";
    for (let i = 0; i < products.length; i++) {
        if (products[i].name.length > longname.length) {
            longname = products[i].name;
        }
    }
    return longname;
};

const que22UsingForOf = (products) => {
    let longname = "";
    for (const product of products) {
        if (product.name.length > longname.length) {
            longname = product.name;
        }
    }
    return longname;
};

const que22UsingForIn = (products) => {
    let longname = "";
    for (const index in products) {
        if (products[index].name.length > longname.length) {
            longname = products[index].name;
        }
    }
    return longname;
};

const que22UsingWhile = (products) => {
    let i = 0;
    let longname = "";
    while (i < products.length) {
        if (products[i].name.length > longname.length) {
            longname = products[i].name;
        }
        i++;
    }
    return longname;
};

const que22UsingReduce = (products) => {
    const longname = products.reduce((longest, current) => {
        return current.name.length > longest.length ? current.name : longest;
    }, "");
    return longname;
};

//console.log(que22UsingForEach(products));

// 23	Find the product with the shortest name.
const que23UsingForEach = (products) => {
    let shortname = products[0].name;
    products.forEach(product => {
        if (product.name.length < shortname.length) {
            shortname = product.name;
        }
    });
    return shortname;
};

const que23UsingFor = (products) => {
    let shortname = products[0].name;
    for (let i = 0; i < products.length; i++) {
        if (products[i].name.length < shortname.length) {
            shortname = products[i].name;
        }
    }
    return shortname;
};

const que23UsingForOf = (products) => {
    let shortname = products[0].name;
    for (const product of products) {
        if (product.name.length < shortname.length) {
            shortname = product.name;
        }
    }
    return shortname;
};

const que23UsingForIn = (products) => {
    let shortname = products[0].name;
    for (const index in products) {
        if (products[index].name.length < shortname.length) {
            shortname = products[index].name;
        }
    }
    return shortname;
};

const que23UsingWhile = (products) => {
    let i = 0;
    let shortname = products[0].name;
    while (i < products.length) {
        if (products[i].name.length < shortname.length) {
            shortname = products[i].name;
        }
        i++;
    }
    return shortname;
};

const que23UsingReduce = (products) => {
    const shortname = products.reduce((shorten, current) => {
        return current.name.length < shorten.length ? current.name : shorten;
    }, "");
    return shortname;
};

//console.log(que23UsingForIn(products));

// 24	List the names of all products with a price less than $10.
const que24UsingFor = (products) => {
    let names = [];
    for (let i = 0; i < products.length; i++) {
        if (products[i].price < 10) {
            names.push(products[i].name);
        }
    }
    return names;
};

const que24UsingForEach = (products) => {
    let names = [];
    products.forEach(product => {
        if (product.price < 10) {
            names.push(product.name);
        }
    });
    return names;
};

const que24UsingForOf = (products) => {
    let names = [];
    for (const product of products) {
        if (product.price < 10) {
            names.push(product.name);
        }
    }
    return names;
};

const que24UsingForIn = (products) => {
    let names = [];
    for (const i in products) {
        if (products[i].price < 10) {
            names.push(products[i].name);
        }
    }
    return names;
};

const que24UsingWhile = (products) => {
    let names = [];
    let i = 0;
    while (i < products.length) {
        if (products[i].price < 10) {
            names.push(products[i].name);
        }
        i++;
    }
    return names;
};

const que24UsingFilterMap = (products) => {
    return products
        .filter(product => product.price < 10)
        .map(product => product.name);
};

const que24UsingReduce = (products) => {
    return products.reduce((names, product) => {
        if (product.price < 10) {
            names.push(product.name);
        }
        return names;
    }, []);
};
//console.log(que24UsingReduce(products));

// 25 Find the average price of products in the "Electronics" category.
const que25UsingFor = (products) => {
    let total = 0;
    let count = 0;
    for (let i = 0; i < products.length; i++) {
        if (products[i].category === "Electronics") {
            total += products[i].price;
            count++;
        }
    }
    return total / count;
}

const que25UsingForEach = (products) => {
    let total = 0;
    let count = 0;
    products.forEach(product => {
        if (product.category === "Electronics") {
            total += product.price;
            count++;
        }
    });
    return total / count
};

const que25UsingForOf = (products) => {
    let total = 0;
    let count = 0;
    for (const product of products) {
        if (product.category === "Electronics") {
            total += product.price;
            count++;
        }
    }
    return total / count
};

const que25UsingForIn = (products) => {
    let total = 0;
    let count = 0;
    for (const i in products) {
        if (products[i].category === "Electronics") {
            total += products[i].price;
            count++;
        }
    }
    return total / count
};

const que25UsingWhile = (products) => {
    let total = 0;
    let count = 0;
    let i = 0;
    while (i < products.length) {
        if (products[i].category === "Electronics") {
            total += products[i].price;
            count++;
        }
        i++;
    }
    return total / count
};

const que25UsingFilterReduce = (products) => {
    const electronics = products.filter(p => p.category === "Electronics");
    if (electronics.length === 0) return 0;
    const total = electronics.reduce((sum, p) => sum + p.price, 0);
    return total / electronics.length;
};

const que25UsingReduce = (products) => {
    const result = products.reduce((acc, product) => {
        if (product.category === "Electronics") {
            acc.total += product.price;
            acc.count++;
        }
        return acc;
    }, { total: 0, count: 0 });
    return result.total / result.count;
};

//console.log(que25UsingReduce(products));

// 26	Count how many products have a price between $10 and $50.
const que26UsingFor = (products) => {
    let count = 0;
    for (let i = 0; i < products.length; i++) {
        if (products[i].price >= 10 && products[i].price <= 50) {
            count++;
        }
    }
    return count;
};

const que26UsingForEach = (products) => {
    let count = 0;
    products.forEach(product => {
        if (product.price >= 10 && product.price <= 50) {
            count++;
        }
    });
    return count;
};

const que26UsingForOf = (products) => {
    let count = 0;
    for (const product of products) {
        if (product.price >= 10 && product.price <= 50) {
            count++;
        }
    }
    return count;
};

const que26UsingForIn = (products) => {
    let count = 0;
    for (const index in products) {
        const p = products[index];
        if (p.price >= 10 && p.price <= 50) {
            count++;
        }
    }
    return count;
};

const que26UsingWhile = (products) => {
    let count = 0;
    let i = 0;
    while (i < products.length) {
        if (products[i].price >= 10 && products[i].price <= 50) {
            count++;
        }
        i++;
    }
    return count;
};

const que26UsingFilter = (products) => {
    return products.filter(p => p.price >= 10 && p.price <= 50).length;
};

const que26UsingReduce = (products) => {
    return products.reduce((count, p) => {
        return (p.price >= 10 && p.price <= 50) ? count + 1 : count
    }, 0);
};

//console.log(que26UsingFilter(products))

// 27	Find the ID and name of the first product that is out of stock.
const que27UsingFor = (products) => {
    for (let i = 0; i < products.length; i++) {
        if (products[i].instock === false)
            return { id: products[i].id, name: products[i].name };
    }
};
const que27UsingForEach = (products) => {
    let result = false;
    products.forEach(product => {
        if (!result && !product.instock)
            result = { id: product.id, name: product.name };
    });
    return result
};

const que27UsingForOf = (products) => {
    for (const product of products) if (!product.instock)
        return { id: product.id, name: product.name };
};

const que27UsingForIn = (products) => {
    for (const index in products) if (!products[index].instock)
        return { id: products[index].id, name: products[index].name };
};

const que27UsingWhile = (products) => {
    let i = 0;
    while (i < products.length) {
        if (!products[i].instock)
            return { id: products[i].id, name: products[i].name };
        i++;
    }
}

const que27UsingFind = (products) => {
    const product = products.find(p => p.instock === false);
    if (product)
        return { id: product.id, name: product.name };
};

// console.log(que27UsingFind(products))

// 28	Check if there are any products with the "Electronics" category that are in stock.

const que28UsingFor = (products) => {
    for (let i = 0; i < products.length; i++) {
        if (products[i].category === "Electronics" && products[i].instock) {
            return true;
        }
    }
    return false;
};

const que28UsingForEach = (products) => {
    let val = false;
    products.forEach(p => {
        if (p.category === "Electronics" && p.instock) {
            return val = true;
        }
    });
    return val;
};

const que28UsingForOf = (products) => {
    for (const product of products) {
        if (product.category === "Electronics" && product.instock) {
            return true;
        }
    }
    return false;
};

const que28UsingForIn = (products) => {
    for (const i in products) {
        if (products[i].category === "Electronics" && products[i].instock) {
            return true;
        }
    }
    return false;
};

const que28UsingWhile = (products) => {
    let i = 0;
    while (i < products.length) {
        if (products[i].category === "Electronics" && products[i].instock) {
            return true;
        }
        i++;
    }
    return false;
};

const que28UsingSome = (products) => {
    return products.some(p => p.category === "Electronics" && p.instock);
};

//console.log(que28UsingSome(products))

// 29	List all products whose names contain the word "Mouse".
const que29UsingFor = (products) => {
    const result = []
    for (let i = 0; i < products.length; i++) {
        if (products[i].name.includes("Mouse"))
            result.push(products[i])
    }
    return result
}

const que29UsingForOf = (products) => {
    const result = []
    for (const product of products) {
        if (product.name.includes("Mouse")) {
            result.push(product)
        }
    }
    return result
}

const que29UsingForIn = (products) => {
    const result = []
    for (const index in products) {
        if (products[index].name.includes("Mouse")) {
            result.push(products[index])
        }
    }
    return result
}

const que29UsingWhile = (products) => {
    const result = [];
    let i = 0;
    while (i < products.length) {
        if (products[i].name.includes("Mouse")) {
            result.push(products[i]);
        }
        i++;
    }
    return result;
};

const que29UsingFilter = (products) => {
    return products.name.filter(products.name === ("Mouse"))
}

const que29UsingReduce = (products) => {
    return products.reduce((acc, p) => {
        if (p.name.includes("Mouse")) {
            acc.push(p);
        }
        return acc;
    }, []);
};
//console.log(que29UsingWhile(products))

// 30	Find the total price of all products that are in stock.
const que30UsingFor = (products) => {
    let total = 0;
    for (let i = 0; i < products.length; i++) {
        if (products[i].instock) {
            total += products[i].price;
        }
    }
    return total;
};

const que30UsingForOf = (products) => {
    let total = 0;
    for (const p of products) {
        if (p.instock) total += p.price;
    }
    return total;
};

const que30UsingForIn = (products) => {
    let total = 0;
    for (const i in products) {
        if (products[i].instock) total += products[i].price;
    }
    return total;
};

const que30UsingWhile = (products) => {
    let total = 0;
    let i = 0;
    while (i < products.length) {
        if (products[i].instock) {
            total += products[i].price;
        }
        i++;
    }
    return total;
};

const que30UsingFilterReduce = (products) => {
    return products.reduce((sum, p) => {
        return p.instock ? sum + p.price : sum
    }, 0);
};

const que30UsingForEach = (products) => {
    let total = 0;
    products.forEach(p => {
        if (p.instock) total += p.price;
    });
    return total;
};
//console.log(que30UsingForEach(products))

// 31	Find the ID and name of the last product in the array.
const que31UsingFor = (products) => {
    let lastProduct = null;
    for (let i = products.length - 1; i >= 0; i--) {
        lastProduct = products[i];
        break;
    }
    return lastProduct
}

const que31UsingForOf = (products) => {
    let lastProduct;
    for (const product of products) lastProduct = product;
    return { id: lastProduct.id, name: lastProduct.name };
}

const que31UsingForIn = (products) => {
    let lastIndex;
    for (const index in products) {
        lastIndex = index;
    }
    const lastProduct = products[lastIndex];
    return { id: lastProduct.id, name: lastProduct.name };
}

const que31UsingWhile = (products) => {
    let i = 0;
    while (i < products.length - 1)
        i++;
    const lastProduct = products[i];
    return { id: lastProduct.id, name: lastProduct.name };
}

const que31Usingslice = (products) => {
    const lastProduct = products.slice(-1)[0];
    return { id: lastProduct.id, name: lastProduct.name };
}

const que31UsingAt = (products) => {
    const lastProduct = products.at(-1);
    return { id: lastProduct.id, name: lastProduct.name };
}

//console.log(que31UsingAt(products))

// 32	Check if a product with the price $9.99 exists.
const que32UsingFor = (products) => {
    for (let i = 0; i < products.length; i++)
        if (products[i].price === 9.99) return true;
    return false;
};

const que32UsingForof = (products) => {
    for (const product of products) {
        if (product.price === 9.99) return true;
    }
    return false;
};

const que32UsingForin = (products) => {
    for (const index in products) {
        if (products[index].price === 9.99) return true;
    }
    return false;
};

const que32Usingwhile = (products) => {
    let i = 0;
    while (i < products.length) {
        if (products[i].price === 9.99) return true;
        i++;
    }
    return false;
};

const que32Usingfilter = (products) => {
    return products.filter(product => product.price === 9.99) !== undefined;
};

const que32Usingforeach = (products) => {
    let val = false;
    products.forEach(product => {
        if (product.price === 9.99) val = true;
    });
    return val;
};

const que32Usingsome = (products) => {
    return products.some(product => product.price === 9.99);
};

const que32Usingfind = (products) => {
    return products.find(product => product.price === 9.99) !== undefined;
};

//console.log(que32Usingfilter(products))
// 33	List all products that are either in the "Electronics" or "Home Decor" categories.
const que33UsingFor = (products) => {
    const productlist = [];
    for (let i = 0; i < products.length; i++) {
        if (products[i].category === 'Electronics' || products[i].category === 'Home Decor') {
            productlist.push(products[i]);
        }
    }
    return productlist;
}

const que33UsingForOf = (products) => {
    const productlist = [];
    for (const product of products) {
        if (product.category === 'Electronics' || product.category === 'Home Decor') {
            productlist.push(product);
        }
    }
    return productlist;
}

const que33UsingForIn = (products) => {
    const productlist = [];
    let categories = ["Electronics", "Home Decor"]
    for (const index in products) {
        if (categories.includes(products[index].category))
            productlist.push(products[index]);
    }
    return productlist;
}

const que33UsingWhile = (products) => {
    const productlist = [];
    let i = 0;
    while (i < products.length) {
        if (products[i].category === "Electronics" || products[i].category === "Home Decor") {
            productlist.push(products[i]);
        }
        i++;
    }
    return productlist;
}

const que33UsingForEach = (products) => {
    let productlist = []
    products.forEach(product => {
        if (product.category === 'Electronics' || product.category === "Home Decor")
            productlist.push(product)
    })
    return productlist
}

const que33UsingReduce = (products) => {
    return products.reduce((acc, product) => {
        if (product.category === "Electronics" || product.category === "Home Decor") {
            acc.push(product)
        }
        return acc;
    }, []);
}
const que33UsingFilter = (products) => {
    return products.filter(product => product.category === 'Electronics' || product.category === 'Home Decor');
}

//console.log(que33UsingForIn(products))
// 34	Find the ID of the product with the name "Desk Lamp".

const que34UsingFor = (products) => {
    for (let i = 0; i < products.length; i++) {
        if (products[i].name === "Desk Lamp") {
            return products[i].id;
        }
    }
    return null;
};

const que34UsingForof = (products) => {
    for (const product of products) {
        if (product.name === "Desk Lamp") {
            return product.id;
        }
    }
    return null;
};

const que34UsingForin = (products) => {
    for (const index in products) {
        if (products[index].name === "Desk Lamp") {
            return products[index].id;
        }
    }
    return null;
};

const que34UsingWhile = (products) => {
    let i = 0;
    while (i < products.length) {
        if (products[i].name === "Desk Lamp") {
            return products[i].id;
        }
        i++;
    }
    return null;
};

const que34UsingForEach = (products) => {
    let result = []
    products.forEach(product => {
        if (product.name === "Desk Lamp")
            result.push(product.id)
    })
    return result
}
//console.log(que34UsingForEach(products))

// 35	Calculate the average price of all products that are not in stock.
const que35UsingFor = (products) => {
    let total = 0
    let count = 0
    for (let i = 0; i < products.length; i++) {
        if (products[i].instock === false)
            total += products[i].price
        count++
    }
    return total
}
const que35UsingForOf = (products) => {
    let total = 0
    for (const product of products) {
        if (product.instock === false)
            total += product.price
    }
    return total
}

const que35UsingForIn = (products) => {
    let total = 0
    for (let index in products) {
        if (products[index].instock === false)
            total += products[index].price
    }
    return total
}

const que35UsingWhile = (products) => {
    let total = 0
    let i = 0
    while (i < products.length) {
        if (products[i].instock === false)
            total += products[i].price
        i++
    }
    return total
}

const que35UsingForEach = (products) => {
    let total = 0
    products.forEach(product => {
        if (product.instock === false)
            total += product.price
    })
    return total
}

const que35UsingFilter = (products) => {
    return products.filter(product => product.instock === false).reduce((acc, product) => acc + product.price, 0)
}
//console.log(que35UsingFilter(products))

// 36	List the names of products whose prices are odd numbers.

const que36UsingFor = (products) => {
    const result = []
    for (let i = 0; i < products.length; i++) {
        if (products[i].price % 2 !== 0) {
            result.push(products[i].name)
        }
    }
    return result
}
const que36UsingForOf = (products) => {
    const result = []
    for (const product of products) {
        if (product.price % 2 !== 0) {
            result.push(product.name)
        }
    }
    return result
}
const que36UsingForIn = (products) => {
    const result = []
    for (const index in products) {
        if (products[index].price % 2 !== 0) {
            result.push(products[index].name)
        }
    }
    return result
}

const que36UsingWhile = (products) => {
    const result = []
    let i = 0
    while (i < products.length) {
        if (products[i].price % 2 !== 0) {
            result.push(products[i].name)
        }
        i++
    }
    return result
}

const que36UsingForEach = (product) => {
    let result = []
    products.forEach(product => {
        if (product.price % 2 !== 0)
            result.push(product.name)
    })
    return result
}

const que36UsingFilter = (products) => {
    return products
        .filter(product => product.price % 2 !== 0)
        .map(product => product.name)
}
//console.log(que36UsingForEach(products))

// 37 Find products that have a price that is a whole number.
const que37UsingFor = (products) => {
    let result = []
    for (let i = 0; i < products.length; i++) {
        if (products[i].price % 1 === 0)
            result.push(products[i])
    }
    return result
}

const que37UsingForOf = (products) => {
    let result = []
    for (const product of products) {
        if (product.price % 1 === 0)
            result.push(product)
    }
    return result
}
const que37UsingForIn = (products) => {
    let result = []
    for (const index in products) {
        if (products[i].price % 1 === 0)
            result.push(products[i])
    }
    return result
}

const que37UsingWhile = (products) => {
    let result = []
    let i = 0
    while (i < products.length) {
        if (products[i].price % 1 === 0)
            result.push(products[i])
        i++
    }
    return result
}

const que37UsingForEach = (product) => {
    let result = []
    products.forEach(product => {
        if (product.price % 1 === 0)
            result.push(product)
    })
    return result
}
const que37UsingFilter = (products) => {
    return products.filter(product => product.price % 1 === 0)
}

//console.log(que37UsingForEach(products))

// 38	Find the ID and price of the product where product name is "Lamp"
const que38UsingFor = (products) => {
    for (let i = 0; i < products.length; i++) {
        if (products[i].name === "Lamp")
            return { ID: products[i].id, Price: products[i].price }
    }
    return null;
};

const que38UsingForOf = (products) => {
    for (const product of products) {
        if (product.name === 'Lamp')
            return { ID: product.id, Name: product.name }
    }
    return null;
}

const que38UsingForIn = (products) => {
    for (const index in products) {
        if (products[index].name === 'Lamp')
            return { ID: products[index].id, Name: products[index].name }
    }
    return null;
}

const que38UsingWhile = (products) => {
    let i = 0
    while (i < products.length) {
        if (products[i].name === "Lamp")
            return { ID: products[i].id, Price: products[i].price }
        i++
    }
    return null;
};

const que38UsingForEach = (products) => {
    let result = []
    products.forEach(product => {
        if (product.name === "Lamp")
            result.push("ID: " + product.id, "Price: " + product.price)
    })
    return result
}
const que38UsingFilter = (products) => {
    return products.filter(p => p.name === "Lamp")
}
//console.log(que38UsingFilter(products))

// 39	Check if there are any products with a price of $819.99.

const que39UsingFor = (products) => {
    for (let i = 0; i < products.length; i++) {
        if (products[i].price === 819.99)
            return true
    }
    return false
}

const que39UsingForOf = (products) => {
    for (let product of products) {
        if (product.price === 819.99)
            return true
    }
    return false
}

const que39UsingForIn = (products) => {
    for (let index in products) {
        if (products[index].price === 819.99)
            return true
    }
    return false
}

const que39UsingWhile = (products) => {
    let i = 0
    while (i < products.length) {
        if (products[i].price === 819.99) {
            return true
        }
        return false
    }
}

const que39UsingSome = (products) => {
    return products.some(product => product.price === 819.99)
}

const que39UsingFind = (products) => {
    return products.find(product => product.price === 819.99) !== undefined
}
//console.log(que39UsingFind(products))
// 40	List all products with an ID greater than 3.
const que40UsingFor = (products) => {
    let result = []
    for (let i = 0; i < products.length; i++)
        if (products[i].id > 3)
            result.push(products[i])
    return result
}

const que40UsingForOf = (products) => {
    let result = []
    for (let product of products)
        if (product.id > 3)
            result.push(products)
    return result
}

const que40UsingForIn = (products) => {
    let result = []
    for (let index in products) {
        if (products[index].id > 3)
            result.push(products[index])
    }
    return result
}
const que40UsingWhile = (products) => {
    let result = []
    let i = 0
    while (i < products.length) {
        if (products[i].id > 3)
            result.push(products[i])
        i++
    }
    return result
}

const que40UsingForEach = (products) => {
    let result = []
    products.forEach(product => {
        if (product.id > 3)
            result.push(product)
    })
    return result
}

const que40UsingFilter = (products) => {
    return products.filter(product => product.id > 3)
}
//console.log(que40UsingForEach(products))
// 41	List all products that are in stock and have a price less than $20.

const que41UsingFor = (products) => {
    let result = []
    for (let i = 0; i < products.length; i++) {
        if (products[i].instock === true && products[i].price < 20)
            result.push(products[i])
    }
    return result
}

const que41UsingForOf = (products) => {
    let result = []
    for (const product of products) {
        if (product.instock === true && product.price < 20)
            result.push(products)
    }
    return result
}

const que41UsingForIn = (products) => {
    let result = 0
    for (let i in products) {
        if (products[i].instock === true && products[i].price < 20)
            result.push(products[i])
    }
    return result
}

const que41UsingWhile = (products) => {
    let result = []
    let i = 0
    while (i < products.length) {
        if (products[i].instock === true && products[i].price < 20)
            result.push(products[i])
        i++
    }
    return result
}

const que41UsingForEach = (products) => {
    let result = []
    products.forEach(p => {
        if (p.instock === true && p.price < 20)
            result.push(p)
    })
    return result
}
//console.log(que41UsingForEach(products))
// 42 List all products that have an odd ID number.
const que42UsingFor = (products) => {
    let result = []
    for (let i = 0; i < products.length; i++) {
        if (products[i].id % 2 !== 0)
            result.push(products[i])
    }
    return result
}

const que42UsingForOf = (products) => {
    let result = []
    for (const p of products) {
        if (p.id % 2 !== 0)
            result.push(p)
    }
    return result
}

const que42UsingForIn = (products) => {
    let result = []
    for (const i in products) {
        if (products[i].id % 2 !== 0)
            result.push(products[i])
    }
    return result
}

const que42UsingWhile = (products) => {
    let result = []
    let i = 0
    while (i < products.length) {
        if (products[i].id % 2 !== 0)
            result.push(products[i])
        i++
    }
    return result
}

const que42UsingForEach = (products) => {
    let result = []
    products.forEach(p => {
        if (p.id % 2 !== 0)
            result.push(p)
    })
    return result
}

const que42UsingFilter = (products) => {
    return products.filter(p => p.id % 2 !== 0)
}
//console.log(que42UsingFilter(products))
// 43	List the names of all products that have a name longer than 10 characters.
const que43UsingFor = (products) => {
    const result = [];
    for (let i = 0; i < products.length; i++) {
        if (products[i].name.length > 10) {
            result.push(products[i].name);
        }
    }
    return result;
}

const que43UsingForOf = (products) => {
    const result = []
    for (let p of products) {
        if (p.name.length > 10) {
            result.push(p)
        }
    }
    return result
}

const que43UsingForIn = (products) => {
    let result = []
    for (let i in products) {
        if (products[i].name.length > 10)
            result.push(products[i].name)
    }
    return result
}

const que43UsingWhile = (products) => {
    let result = []
    let i = 0
    while (i < products.length) {
        if (products[i].name.length > 10)
            result.push(products[i])
        i++
    }
    return result
}

const que43UsingForEach = (products) => {
    let result = []
    products.forEach(p => {
        if (p.name.length > 10)
            result.push(p.name)
    })
    return result
}

const que43UsingFilter = (products) => {
    return products.filter(p => p.name.length > 10).map(p => p.name)
}
//console.log(que43UsingFilter(products))
// 44	Find the ID and name of the product that is the third item in the array.
const que44UsingFor = (products) => {
    for (let i = 0; i < products.length; i++) {
        if (i === 2)
            return { ID: products[i].id, Name: products[i].name }
    }
    return null
}

const que44UsingForIn = (products) => {
    for (let index in products) {
        let product = products[index];
        if (products[2] === 2) {
            return ({ ID: product.id, Nmae: product.name })
        }
    }
}

const que44Usingat = (products) => {
    const result = products.at(2)
    return { ID: result.id, Name: result.name }
}
const que44UsingWhile = (products) => {
    let i = 0;
    while (i < products.length) {
        if (i === 2) {
            const product = products[i];
            return { ID: product.id, Name: product.name }
        }
        i++;
    }
}
//console.log(que44Usingat(products))

// 45	Find the average length of all product names.
const que45UsingFor = (products) => {
    let total = 0
    for (let i = 0; i < products.length; i++) {
        total += products[i].name.length
    }
    return total / products.length
}

const que45UsingForOf = (products) => {
    let total = 0
    for (const product of products) {
        total += product.name.length
    }
    return total / products.length
}

const que45UsingForIn = (products) => {
    let total = 0
    for (const i in products) {
        total += products[i].name.length
    }
    return total / products.length
}

const que45UsingWhile = (products) => {
    let total = 0
    let i = 0
    while (i < products.length) {
        total += products[i].name.length
        i++
    }
    return total / products.length
}

const que45UsingForEach = (products) => {
    let total = 0
    products.forEach(p => {
        total += p.name.length
    })
    return total / products.length
}
//console.log(que45UsingForEach(products))

// 46	Calculate the total length of all product names combined.
const que46UsingFor = (products) => {
    let totalength = 0
    for (let i = 0; i < products.length; i++) totalength += products[i].name.length
    return totalength
}

const que46UsingForOf = (products) => {
    let totalength = 0
    for (let product of products) totalength += product.name.length
    return totalength
}

const que46UsingForIn = (products) => {
    let totalength = 0
    for (let i in products) totalength += products[i].name.length
    return totalength
}

const que46UsingWhile = (products) => {
    let totalength = 0
    let i = 0
    while (i < products.length) {
        totalength += products[i].name.length
        i++;
    }
    return totalength;
}

const que46UsingForEach = (products) => {
    let totalength = 0
    products.forEach(product => {
        totalength += product.name.length
    })
    return totalength
}

//console.log(que46UsingForEach(products))

// 47	Find the id of lowest priced product.
const que47UsingFor = (products) => {
    let lowprice = products[0];
    for (let i = 1; i < products.length; i++) {
        if (products[i].price < lowprice.price) lowprice = products[i];
    }
    return { ID: lowprice.id }
};

const que47UsingForIn = (products) => {
    let lowprice = products[0];
    for (let index in products) {
        if (products[index].price < min.price) {
            lowprice = products[index];
        }
    }
    return { ID: lowprice.id }
};
const que47UsingForOf = (products) => {
    let lowprice = products[0];
    for (let product of products) {
        if (product.price < lowprice.price) {
            lowprice = product;
        }
    }
    return { ID: lowprice.id };
};

const que47UsingWhile = (products) => {
    let i = 1;
    let lowprice = products[0];
    while (i < products.length) {
        if (products[i].price < lowprice.price) {
            lowprice = products[i];
        }
        i++;
    }
    return { ID: lowprice.id };
};

const que47UsingForEach = (products) => {
    let lowprice = products[0];
    products.forEach(product => {
        if (product.price < lowprice.price) {
            lowprice = product;
        }
    });
    return { ID: lowprice.id };
};

const que47UsingReduce = (products) => {
    const lowprice = products.reduce((acc, product) => product.price < acc.price ? product : acc, products[0]);
    return { ID: lowprice.id };
};

//console.log(que47UsingReduce(products))

// 48	Count how many products have a name that starts with the letter 'B'.
const que48UsingFor = (products) => {
    let count = 0
    for (let i = 0; i < products.length; i++) {
        if (products[i].name[0] === 'B')
            count++
    }
    return count
}

const que48UsingForOf = (products) => {
    let count = 0;
    for (let product of products) {
        if (product.name[0] === 'B')
            count++
    }
    return count
}

const que48UsingForIn = (products) => {
    let count = 0
    for (let index in products) {
        if (products[index].name[0] === 'B')
            count++
    }
    return count
}
const que48UsingWhile = (products) => {
    let count = 0
    let i = 0
    while (i < products.length) {
        if (products[i].name[0] === 'B')
            i++
        count++
    }
    return count;
}

const que48UsingFoEach = (products) => {
    let count = 0
    products.forEach(p => {
        if (p.name[0] === 'B')
            count++
    })
    return count
}

const que48UsingFilter = (products) => {
    return products.filter(p => p.name[0] === 'B').length
}

//console.log(que48UsingFilter(products))

// 49	Find the product which startwith 'C' and instock true
// If you do not know name will be defined then always put name? so code next will not break
const que49UsingFor = (products) => {
    let result = []
    for (let i = 0; i < products.length; i++) {
        if (products[i]?.name?.toLowerCase().startsWith('c') && products[i].instock === true)
            result.push(products[i])
    }
    return result
}
console.log("que49UsingFor", que49UsingFor(products))
const que49UsingForOf = (products) => {
    let result = []
    for (let product of products) {
        if (products.name[0] === 'c' && products[i].instock === true)
            result.push(product.name)
    }
    return result
}

const que49UsingForIn = (products) => {
    let result = []
    for (let i in products) {
        if (products[i].name[0] === 'C' && products[i].instocl === true)
            result.push(products[i].name)
    }
    return result
}

const que49UsingWhile = (products) => {
    let result = []
    let i = 0
    while (i < products.length) {
        if (products[i].name[0] === 'C' && products[i].instocl === true)
            result.push(products[i].name)
        i++
    }
    return count;
}

// console.log(que49UsingFor(products))