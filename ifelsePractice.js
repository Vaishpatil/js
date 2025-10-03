// 10 Basic If-Else Questions with Input and Output

// Here are 10 basic if-else questions with examples of user input and the corresponding output.
// 1. Positive or Negative Number
// * Input: A number.
// * Logic: Check if the number is greater than zero.
// * Output: "Positive" or "Negative".
// * Example:
//     * Input: 7
//     * Output: Positive

const que1IfElse = (number) => {
    if (typeof number !== 'number') return "invalid input"
    else if (number > 0) return "number is positive"
    else if (number < 0) return "number is negative "
    else if (number === 0) return "number is zero"
    else return "invalid input"
}

const que1Ternary = (number) => {
    return typeof number !== 'number' ? "invalid input" :
        number > 0 ? "number is positive " : number < 0 ? "number is negative " : "number is zero";
}

const que1AndOperator = (number) => {
    return ((number > 0 && "number is positive") || (number < 0 && "number is negative") || (number === 0 && "number is zero") || "invalid input")
}
//console.log(que1IfElse())
// 2. Leap Year
// * Input: A year.
// * Logic: Check if the year is divisible by 4.
// * Output: "Leap year" or "Not a leap year".
// * Example:
//     * Input: 2024
//     * Output: Leap year

const que2UsingIfElse = (year) => {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return "Leap Year"
    } else return "Not a Leap Year"
}

const que2UsingTernary = (year) => {
    return (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) ? "Leap Year" : "Not a Leap Year";
}
//console.log(que2UsingIfElse(1900))

// 3. Even or Odd Number
// * Input: A number.
// * Logic: Check if the number has a remainder of 0 when divided by 2.
// * Output: "Even" or "Odd".
// * Example:
//     * Input: 15
//     * Output: Odd

const que3UsingIfElse = (number) => {
    if (typeof number !== 'number') return "invalid input"
    else if (number % 2 === 0) return "Even Number"
    else return "Odd Number"
}

const que3UsingTernary = (number) => {
    return typeof number !== 'number' ? "invalid input" : number % 2 === 0 ? "Even number" : "Odd Number"
}

const que3UsingAndOperator = (number) => {
    return ((typeof number !== 'number' && "invalid input") || (number % 2 === 0 && "Even Number") || "Odd Number")
}

//console.log(que3UsingIfElse(78))
// 4. Passing or Failing Grade
// * Input: A score (out of 100).
// * Logic: Check if the score is greater than or equal to 60.
// * Output: "Pass" or "Fail".
// * Example:
//     * Input: 75
//     * Output: Pass
const que4UsingIfElse = (score) => {
    if (score > 100) return "Invalid Grade"
    else if (score >= 60) return "Pass"
    else return "Fail"
}

const que4UsingTernary = (score) => {
    return score > 100 ? "Invalid Grade" : score >= 60 ? "Pass" : "Fail"
}

const que4UsingAndOperator = (score) => {
    return ((score > 100 && "Invalid Grade") || (score >= 60 && "Pass") || "Fail")
}
//console.log(que4UsingAndOperator(101))

// 5. Voting Eligibility
// * Input: A person's age.
// * Logic: Check if the age is greater than or equal to 18.
// * Output: "Eligible to vote" or "Not eligible to vote".
// * Example:
//     * Input: 22
//     * Output: Eligible to vote

const que5UsingIfElse = (age) => {
    if (age >= 18) return "Eligible to Vote"
    else return "Not Eligible to Vote"
}

const que5UsingTernary = (age) => {
    return age >= 18 ? "Eligible to Vote" : "Not Eligible to Vote"
}

const que5UsingAndOperator = (age) => {
    return ((age >= 18 && "Eligible to Vote") || "Not Eligible to Vote")
}

//console.log(que5UsingAndOperator(64))
// 6. Password Length
// * Input: A string (the password).
// * Logic: Check if the string's length is greater than or equal to 8.
// * Output: "Password is valid" or "Password is too short".
// * Example:
//     * Input: myPass123
//     * Output: Password is valid
const que6UsingIfElse = (password) => {
    if (password.length >= 8) return "Password is valid"
    else return "Password is too short"
}

const que6UsingTernary = (password) => {
    const result = (password.length >= 8) ? "Password is valid" : "Password is too short"
    return result
}

const que6UsingAndOperator = (password) => {
    return ((password.length >= 8 && "Password is Valid") || "Password is too Short")
}
//console.log(que6UsingAndOperator("myPass"))

// 7. Product Stock
// * Input: The quantity of a product.
// * Logic: Check if the quantity is greater than 0.
// * Output: "In Stock" or "Out of Stock".
// * Example:
//     * Input: 0
//     * Output: Out of Stock
const que7UsingIfElse = (quantity) => {
    if (isNaN(quantity)) return "Invalid Input"
    else if (quantity > 0) return "In Stock"
    else return "Out of Stock"
}

const que7UsingTernary = (quantity) => {
    const result = isNaN(quantity) ? "Invalid Input" : quantity > 0 ? "In Stock" : "Out of Stock"
    return result
}

const que7UsingAnd = (quantity) => {
    return ((isNaN(quantity) && "Invalid Input") || (quantity > 0 && "In Stock") || "Out Of Stock")
}
//console.log(que7UsingAnd(70))

// 8. Vowel or Consonant
// * Input: A single letter.
// * Logic: Check if the letter is 'a', 'e', 'i', 'o', or 'u'.
// * Output: "Vowel" or "Consonant".
// * Example:
//     * Input: b
//     * Output: Consonant
const que8UsingIfElse = (letter) => {
    letter = letter.toLowerCase()
    if (typeof letter !== 'string' || letter.length !== 1) return "Invalid Input"
    else if (letter === 'a' || letter === 'e' || letter === 'i' || letter === 'o' || letter === 'u')
        return "Vowel"
    else return "Consonant"
}

const que8UsingTernary = (letter) => {
    if (typeof letter !== 'string' || letter.length !== 1) return "Invalid Input"
    return ('aeiou'.includes(letter.toLowerCase())) ? "Vowel" : "Consonant"
}

const que8UsingAnd = (letter) => {
    const result = (((typeof letter !== 'string' || letter.length !== 1) && "Invalid Input") || ('aeiou'.includes(letter) && "Vowel") || "Consonant")
    return result
}
//console.log(que8UsingAnd())
// 9. Divisibility by 5
// * Input: A number.
// * Logic: Check if the number has a remainder of 0 when divided by 5.
// * Output: "Divisible by 5" or "Not divisible by 5".
// * Example:
//     * Input: 25
//     * Output: Divisible by 5
const que9UsingIfElse = (number) => {
    if (typeof number !== 'number') return "Invalid Input"
    if (number % 5 === 0) return "Divisible by 5"
    else return "Not divisible by 5"
}

//!(number instanceof Number) to check data type
const que9UsingTernary = (number) => {
    const result = !(number instanceof Number) ? "Invalid Input"
        : number % 5 === 0 ? "hahahDivisible by 5" : "Not divisible by 5"
    return result
}

const que9UsingAnd = (number) => {
    const result = (((typeof number !== 'number') && "Invalid Input") || (number % 5 === 0 && "Divisible by 5") || "Not Divisible by 5")
    return result
}
console.log(que9UsingIfElse())

// 10. Number Comparison
// * Input: Two numbers.
// * Logic: Check if the first number is greater than the second.
// * Output: "First number is larger" or "Second number is larger or they are equal".
// * Example:
//     * Input: 10, 4
//     * Output: First number is larger
const que10UsingIfElse = (num1, num2) => {
    if (num1 > num2) return "First number is larger"
    else if (num1 < num2) return "Second number is larger"
    else if (num1 === num2) return "Numbers are equal"
    else return "Invalid input"
}

const que10UsingTernary = (num1, num2) => {
    const result = num1 > num2 ? "First number is larger" :
        num1 < num2 ? "Second number is larger" : num1 === num2 ? "Numbers are equal" :
            "Invalid Input"
    return result
}

const que10UsingAndOperator = (num1, num2) => {
    return (((typeof num1, num2 !== 'number' && isNaN(num1, num2)) && "invalid input") || (num1 > num2 && "First Number is larger") ||
        (num1 < num2 && "Second number is larger") || (num1 == num2 && "Numbers are equal"))
}
//console.log(que10UsingAndOperator(68, 68))