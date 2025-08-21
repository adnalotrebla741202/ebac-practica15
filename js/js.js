// CALCULADORA DE DESCUENTO
function discountCalculator(realPrice, discountPercentage)
{
    let discountAmount = realPrice * (discountPercentage / 100);
    let finalPrice = realPrice - discountAmount;
    return finalPrice;
}

document.getElementById('result1').innerHTML = ("$" + discountCalculator(1000, 20) + ", $" + discountCalculator(1350, 5) +
", $" + discountCalculator(1820, 15) + ", $" + discountCalculator(8712, 25) + ", $" + discountCalculator(228, 7.5));

// CONVERSIÓN DE TEMPERATURAS
function temperatureConverter(temperatureValue, originUnit)
{ 
    const celsius = "c";
    const fahrenheit = "f";
    let celsiusToFahrenheit, fahrenheitToCelsius;
  
    if (originUnit.toLowerCase() === celsius) 
    {
        celsiusToFahrenheit = (temperatureValue * 1.8) + 32;
        return celsiusToFahrenheit;
    }
  
    if (originUnit.toLowerCase() === fahrenheit) 
    {
        fahrenheitToCelsius = (temperatureValue - 32) / 1.8;
        return fahrenheitToCelsius;
    }
  }

  document.getElementById('result2').innerHTML = temperatureConverter(30, "C") + "°F, "+ temperatureConverter(86, "f") + "°C, "
  + temperatureConverter(46, "c") + "°F, " + temperatureConverter(55, "F") + "°C, " + temperatureConverter(0, "C") + "°F";

//   CALCULADORA DE PROMEDIO
function average(schoolScores)
{
    let scoreSum = 0;
    let scoreAverage = 0;
    let scoreCounter;

    for(scoreCounter = 0; scoreCounter < schoolScores.length; scoreCounter++)
    { 
        scoreSum += schoolScores[scoreCounter];
    }
    scoreAverage = scoreSum / schoolScores.length;
    return scoreAverage;
}

document.getElementById('result3').innerHTML = average([6, 7, 8, 9, 10]) + ", " + average([9, 10, 10]) + ", " + 
average([5, 6, 7, 7]) + ", " + average([3, 4, 5, 6, 7, 1, 2]) + ", " + average([10, 9, 9, 8, 8, 7]);

// GENERADOR DE TABLAS DE MULTIPLICAR
function multiplicationTable(multiplyingValue)
{
    let multiplicationCounter = 0;
    let multiplicationResults = "";
    while(multiplicationCounter < 10)
    {
        multiplicationResults += multiplyingValue + " x " + (multiplicationCounter + 1) + " = " + (multiplicationCounter + 1) * multiplyingValue + "<br>";
        multiplicationCounter++;   
    }
    return multiplicationResults;
}

document.getElementById('result4').innerHTML = multiplicationTable(2) + "<br>" + 
                                               multiplicationTable(4) + "<br>" +
                                               multiplicationTable(6) + "<br>" + 
                                               multiplicationTable(8) + "<br>" +
                                               multiplicationTable(10); 

// VALIDADOR DE CORREO EELECTRÓNICO
function emailValidator(email) 
{
    let emailValidationCondition, emailValidationResult;
    let emailPattern = /(^[0-9a-zA-Z]+[-._+&])*[0-9a-zA-Z]+@([-0-9a-zA-Z]+[.])+[a-zA-Z]{2,6}$/;
    emailValidationCondition = emailPattern.test(email);
   
    if (emailValidationCondition == true) 
    {
        emailValidationResult = "Email Correcto";
    } 
    else 
    {   
        emailValidationResult = "Email Incorrecto";
    }

    return emailValidationResult;
}
   
document.getElementById('result5').innerHTML = emailValidator("juan.sanchez@gmail.com") + ", " + emailValidator("juan.sanchez@gmail.")
+ ", " + emailValidator("juan.sanchezgmail.com") + ", " + emailValidator("juan@gmail.com") + ", " + emailValidator("juan@gmail")
+ ", " + emailValidator("juan@cfe.co");

// CALCULADORA BÁSICA
function basicCalculator(calculatorOperatorOne, calculatorOperatorTwo, calculatorOperationType)
{
    let calculatorOperationResult;
    switch (calculatorOperationType)
    {
        case "+":
            calculatorOperationResult = calculatorOperatorOne + " " + calculatorOperationType + " " 
            + calculatorOperatorTwo + " = " + (calculatorOperatorOne + calculatorOperatorTwo) + "<br><br>";
            return calculatorOperationResult;
            break;

        case "-":
            calculatorOperationResult = calculatorOperatorOne + " " + calculatorOperationType + " " 
            + calculatorOperatorTwo + " = " + (calculatorOperatorOne - calculatorOperatorTwo) + "<br><br>";
            return calculatorOperationResult;
            break;
        case "*":
            calculatorOperationResult = calculatorOperatorOne + " " + calculatorOperationType + " " 
            + calculatorOperatorTwo + " = " + (calculatorOperatorOne * calculatorOperatorTwo) + "<br><br>";
            return calculatorOperationResult;
            break;
        case "/":
            calculatorOperationResult = calculatorOperatorOne + " " + calculatorOperationType + " " 
            + calculatorOperatorTwo + " = " + (calculatorOperatorOne / calculatorOperatorTwo) + "<br><br>";
            return calculatorOperationResult;
            break;
        default:
            calculatorOperationResult = "La opción ingresada no es válida<br><br>";
            return calculatorOperationResult;
    }
}

document.getElementById('result6').innerHTML = basicCalculator(5, 3, "+") + basicCalculator(20, 8, "-")
+ basicCalculator(5, 3, "*") + basicCalculator(20, 4, "/") + basicCalculator(20, 4, 1) + 
basicCalculator(7, 6, "+") + basicCalculator(15, 12, "-") + basicCalculator(2, 8, "*") + 
basicCalculator(121, 11, "/") + basicCalculator(20, 4, "l");

// IDENTIFICAR EL DÍA DE LA SEMANA
function weekDay(weekDayNumber)
{
    let weekDayText;
    switch (weekDayNumber)
    {
        case 1:
            weekDayText = "Hoy Es Lunes<br><br>";
            return weekDayText;
            break;
        case 2:
            weekDayText = "Hoy Es: Martes<br><br>";
            return weekDayText;
            break;
        case 3:
            weekDayText = "Hoy Es: Miércoles<br><br>";
            return weekDayText;
            break;
        case 4:
            weekDayText = "Hoy Es: Jueves<br><br>";
            return weekDayText;
            break;
        case 5:
            weekDayText = "Hoy Es: Viernes<br><br>";
            return weekDayText;
            break;
        case 6:
            weekDayText = "Hoy Es: Sábado<br><br>";
            return weekDayText;
            break;
        case 7:
            weekDayText = "Hoy Es: Domingo<br><br>";
            return weekDayText;
            break;
        default:
            weekDayText = "La opción ingresada no es válida<br><br>";
            return weekDayText;
    }
}

document.getElementById('result7').innerHTML = weekDay(0) + weekDay(1) + weekDay(2) + weekDay(3) + weekDay(4) +
weekDay(5) + weekDay(6) + weekDay(7) + weekDay(8);

// ASIGNACIÓN DE BECAS ESCOLARES
function schoolScholarship (schoolAverage)
{
    let scholarshipCandidate;
    if (schoolAverage >= 8.5)
    {
        scholarshipCandidate = "El estudiante es candidato a una beca escolar<br><br>";
        return scholarshipCandidate;
    }
    else
    {
        scholarshipCandidate = "El estudiante no es candidato a una beca escolar<br><br>";
        return scholarshipCandidate;
    }
}

document.getElementById('result8').innerHTML = schoolScholarship(7) + schoolScholarship(9) + schoolScholarship(8) + 
                                               schoolScholarship(10) + schoolScholarship(8.4) + schoolScholarship(8.5);

// CATEGORÍAS DE LIBROS
function bookCategory(bookGender) 
{
    const gender = bookGender.toLowerCase();
    let recommendation;
    switch (gender) 
    {
        case "fantasia":
            recommendation = 'Te recomiendo <i>"El Señor de los Anillos"</i> de J.R.R. Tolkien.<br><br>';
            return recommendation;
            break;
        case "ciencia ficcion":
            recommendation = 'Te recomiendo <i>"Dune"</i> de Frank Herbert.<br><br>';
            return recommendation;
            break;
        case "misterio":
            recommendation = 'Te recomiendo <i>"La chica del tren"</i> de Paula Hawkins.<br><br>';
            return recommendation;
            break;
        case "romance":
            recommendation = 'Te recomiendo <i>"Orgullo y prejuicio"</i> de Jane Austen.<br><br>';
            return recommendation;
            break;
        case "historia":
            recommendation = 'Te recomiendo "<i>Sapiens: De animales a dioses"</i> de Yuval Noah Harari.<br><br>';
            return recommendation;
            break;
        case "autoayuda":
            recommendation = 'Te recomiendo "<i>Los 7 hábitos de la gente altamente efectiva"</i> de Stephen Covey.<br><br>';
            return recommendation;
            break;
        default:
            recommendation = 'Lo siento, no tengo recomendaciones para ese <i>"género"</i>.<br><br>';
            return recommendation;
    }
}

document.getElementById('result9').innerHTML = bookCategory("fantasia") + bookCategory("CIENCIA FICCION") + 
bookCategory("MISTERIO") + bookCategory("romance") + bookCategory("historia") + bookCategory("politica") + 
bookCategory("AUTOAYUDA");

// DECUENTOS POR COMPRA EN VOLUMEN

function volumePurchase(originalPurchaseAmount) 
{
    let purchaseDiscount = 0;
    if (originalPurchaseAmount > 2000)
    {
        discountPercentage = 0.30; // 30% de descuento
    }
    else if (originalPurchaseAmount > 1500)
    {
            discountPercentage = 0.25; // 25% de descuento
    }
    else if (originalPurchaseAmount > 1000)
    {
        discountPercentage = 0.20; // 20% de descuento
    }
    else if (originalPurchaseAmount > 500) 
    {
        discountPercentage = 0.10; // 10% de descuento
    } 
    else if (originalPurchaseAmount > 100) 
    {
        discountPercentage = 0.05; // 5% de descuento
    }
    else
    {
        discountPercentage = 0; // 0% de descuento
    }
    let discountAmount = originalPurchaseAmount * discountPercentage;
    let finalPurchaseAmount = originalPurchaseAmount - discountAmount;

    let volumePurchaseText = "El monto de compra es de $" + originalPurchaseAmount + 
    " obteniendo un descuento de " + (discountPercentage * 100) + "% da un total de $" + finalPurchaseAmount
    +".<br><br>";
    return volumePurchaseText;
}

document.getElementById('result10').innerHTML = volumePurchase(2500) + volumePurchase(1600) + volumePurchase(1200) + 
volumePurchase(600) + volumePurchase(150) + volumePurchase(90);