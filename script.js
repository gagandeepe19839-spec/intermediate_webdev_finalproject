
document.addEventListener("DOMContentLoaded", function () {

    const principalInput = document.getElementById("principal");
    const rateInput = document.getElementById("rate");
    const timeInput = document.getElementById("time");
    const calculateButton = document.getElementById("calculate");
    const interestOutput = document.getElementById("interest");
    const totalOutput = document.getElementById("total");

    // Check whether all required HTML elements exist
    if (
        !principalInput ||
        !rateInput ||
        !timeInput ||
        !calculateButton ||
        !interestOutput ||
        !totalOutput
    ) {
        console.error("Required HTML elements are missing.");
        return;
    }

    calculateButton.addEventListener("click", function () {

        // Convert input values to numbers
        const principal = Number(principalInput.value);
        const rate = Number(rateInput.value);
        const time = Number(timeInput.value);

        // Validate input values
        if (
            principalInput.value.trim() === "" ||
            rateInput.value.trim() === "" ||
            timeInput.value.trim() === "" ||
            !Number.isFinite(principal) ||
            !Number.isFinite(rate) ||
            !Number.isFinite(time) ||
            principal <= 0 ||
            rate < 0 ||
            time <= 0
        ) {
            interestOutput.textContent = "Please enter valid values.";
            totalOutput.textContent = "";
            return;
        }

        // Calculate Simple Interest
        const interest = (principal * rate * time) / 100;

        // Calculate Total Amount
        const totalAmount = principal + interest;

        // Display results
        interestOutput.textContent =
            "Interest: " + interest.toFixed(2);

        totalOutput.textContent =
            "Total Amount: " + totalAmount.toFixed(2);
    });

});
