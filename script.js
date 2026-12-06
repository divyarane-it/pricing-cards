
// GET ELEMENTS
const billingToggle = document.getElementById("billingToggle");

const monthlyLabel = document.getElementById("monthlyLabel");
const yearlyLabel = document.getElementById("yearlyLabel");

const prices = document.querySelectorAll(".amount");
const billingInfo = document.querySelectorAll(".billing-info");


// MONTHLY / YEARLY TOGGLE
billingToggle.addEventListener("change", function () {

    const isYearly = billingToggle.checked;

    prices.forEach(function (price, index) {

        if (isYearly) {
            price.textContent = price.dataset.yearly;
            billingInfo[index].textContent = "Billed yearly";
        } else {
            price.textContent = price.dataset.monthly;
            billingInfo[index].textContent = "Billed monthly";
        }

    });

    // UPDATE LABEL COLORS
    monthlyLabel.classList.toggle("active", !isYearly);
    yearlyLabel.classList.toggle("active", isYearly);

});


// GET STARTED BUTTONS
const planButtons = document.querySelectorAll(".plan-button");

planButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedPlan = button.dataset.plan;

        alert("You selected the " + selectedPlan + " plan!");

    });

});
