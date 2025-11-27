function sum(num1, num2)
{
    return num1 + num2
}

function subtract(num1, num2)
{
    return num1 - num2
}

function multiply(num1, num2)
{
    return num1*num2
}

function divide(num1, num2)
{
    if(num2 === 0)
    {
        return "Can't divide by zero (infinity)"
    }
    return num1 / num2
}

const num_btns = document.querySelectorAll(".numbers .num")
const operators_btns = document.querySelectorAll(".operators button")
const display = document.querySelector(".display")
const equal_btn = document.querySelector(".equal")
const clear_btn = document.querySelector(".clear")
const decimal_btn = document.querySelector(".decimal")
display.textContent = ''
let num_1 = '' 
let num_2 = ''
let result = 0
let operation = ''
let Num1locked = false
let operations = ['+', '-', '/', '*']


num_btns.forEach((num_btn) => {
    num_btn.addEventListener("click", (event) => {
        if(!Num1locked)
        {
            display.textContent = ''
            num_1 += event.target.textContent
            display.textContent = num_1
            console.log(`num1: ${num_1}`)            
        }
        else {
            num_2 += event.target.textContent
            display.textContent += event.target.textContent
            console.log(`num2: ${num_2}`)
        }

    })
})
operators_btns.forEach((operator) => {
    operator.addEventListener("click", (event) => {
        if (num_1 !== '' && num_2 === '')
        { 
            operation = event.target.textContent
            Num1locked = true
            display.textContent += operation
        }
        else {
            num_1 = +num_1
            num_2 = +num_2
            result = operate(num_1, num_2, operation)
            operation = event.target.textContent
            display.textContent = result.toFixed(2) + operation
            num_1 = result
            num_2 = ''
        }    
    })
})

equal_btn.addEventListener("click", () => {
    num_1 = +num_1
    num_2 = +num_2
    console.log(operation)
    result = operate(num_1, num_2, operation)
    display.textContent = result.toFixed(2)
    Num1locked = false
    num_1 = ''
    num_2 = ''
})

clear_btn.addEventListener("click", () => {
    num_1 = ''
    num_2 = ''
    operation = ''
    result = 0
    Num1locked = false
    display.textContent = ''
})

decimal_btn.addEventListener("click", () => {
    if (Num1locked)
    {
        num_2 = num_2.slice(0, -1);
        display.textContent = display.textContent.slice(0, -1);
    }
    else if (!Num1locked)
    {
        num_1 = num_1.slice(0, -1);
        display.textContent = display.textContent.slice(0, -1);
    }
    else if (operations.includes(display.textContent.at(-1)))
    {
        display.textContent = display.textContent.slice(0, -1);
        operation = ''
    }
})

document.addEventListener("keydown", (event) => {
    let key = event.key
    if ('0123456789'.includes(key))
    {
        if(!Num1locked)
        {
            display.textContent = ''
            num_1 += key
            display.textContent = num_1
            console.log(`num1: ${num_1}`)            
        }
        else {
            num_2 += key
            display.textContent += key
            console.log(`num2: ${num_2}`)
        }
    }
    else if (key === "Enter")
    {
        num_1 = +num_1
        num_2 = +num_2
        console.log(operation)
        result = operate(num_1, num_2, operation)
        display.textContent = result.toFixed(2)
        Num1locked = false
        num_1 = ''
        num_2 = ''   
    }
    else if (key === "Backspace") 
    {
        if (Num1locked)
        {
            num_2 = num_2.slice(0, -1);
            display.textContent = display.textContent.slice(0, -1);
        }
        else if (!Num1locked)
        {
            num_1 = num_1.slice(0, -1);
            display.textContent = display.textContent.slice(0, -1);
        }
        else if (operations.includes(display.textContent.at(-1)))
        {
            display.textContent = display.textContent.slice(0, -1);
            operation = ''
        }    
    }
    else if (key === "Escape")
    {
        num_1 = ''
        num_2 = ''
        operation = ''
        result = 0
        Num1locked = false
        display.textContent = ''
    }
    else if ("+-/*".includes(key))
    {
         if (num_1 !== '' && num_2 === '')
        { 
            operation = key
            Num1locked = true
            display.textContent += operation
        }
        else {
            num_1 = +num_1
            num_2 = +num_2
            result = operate(num_1, num_2, operation)
            operation = key
            display.textContent = result.toFixed(2) + operation
            num_1 = result
            num_2 = ''
        }    
    }
})


function operate(num1, num2, operator)
{
    if (operator === '+')
    {
        return sum(num1, num2)
    }
    else if (operator === '-')
    {
        return subtract(num1, num2)
    }
    else if (operator === '*')
    {
        return multiply(num1, num2)
    }
    else if (operator === '/')
    {
        return divide(num1, num2)
    }
    else {
        return "NOT Working"
    }
}