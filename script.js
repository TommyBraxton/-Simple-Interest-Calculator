document.getElementById('calculateBtn').addEventListener('click', function() {
    // Get inputs
    const principal = parseFloat(document.getElementById('principal').value);
    const rate = parseFloat(document.getElementById('rate').value);
    const time = parseFloat(document.getElementById('time').value);
    const resultBox = document.getElementById('resultBox');

    // Validate inputs
    if (isNaN(principal) || isNaN(rate) || isNaN(time) || principal <= 0 || rate <= 0 || time <= 0) {
        alert("Please enter valid positive numbers in all fields.");
        resultBox.style.display = "none";
        return;
    }

    // Simple Interest formula: Interest = (P * R * T) / 100
    const interest = (principal * rate * time) / 100;
    const totalAmount = principal + interest;

    // Display results formatted to 2 decimal places
    document.getElementById('interestResult').innerText = `N{interest.toFixed(2)}`;
    document.getElementById('totalResult').innerText = `N{totalAmount.toFixed(2)}`;
    
    // Show result box
    resultBox.style.display = "block";
});