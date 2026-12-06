const calculateVehicle = (vehicle, profile) => {

    // 1. Calculate loan amount
    const loanAmount =
        vehicle.price - vehicle.downPayment;

    // 2. Calculate total loan interest (Flat Rate)
    const totalInterest =
        loanAmount * (vehicle.interestRate / 100) * vehicle.loanYears;

    // 3. Calculate total loan repayment
    const totalRepayment =
        loanAmount + totalInterest;

    // 4. Calculate monthly instalment
    const monthlyInstalment =
        loanAmount === 0 ? 0 :
            totalRepayment / (vehicle.loanYears * 12);

    // 5. Calculate monthly running cost
    const monthlyRunningCost =
        (vehicle.insurance / 12) +
        (vehicle.roadTax / 12) +
        vehicle.fuel +
        vehicle.parking +
        vehicle.erp +
        vehicle.maintenance;

    // 6. Calculate total monthly vehicle cost
    const totalMonthlyCost =
        monthlyInstalment + monthlyRunningCost;

    // 7. Calculate annual vehicle cost
    const annualCost =
        totalMonthlyCost * 12;

    // 8. Calculate income percentage
    const incomePercentage =
        profile.monthlyIncome > 0 ?
            (totalMonthlyCost / profile.monthlyIncome) * 100 : null;

    // 9. Calculate available vehicle budget
    const availableBudget =
        profile.monthlyIncome -
        profile.monthlyExpenses -
        profile.monthlyCommitments -
        profile.savingsTarget;

    // 10. Calculate remaining monthly balance
    const remainingBalance =
        availableBudget - totalMonthlyCost;

    // 11. Check affordability
    let affordability;

    if (remainingBalance >= 0) {
        affordability = "Within Budget";
    } else {
        affordability = "Over Budget";
    }

    // Return all calculation results
    return {
        loanAmount,
        totalInterest,
        totalRepayment,
        monthlyInstalment,
        monthlyRunningCost,
        totalMonthlyCost,
        annualCost,
        incomePercentage,
        availableBudget,
        remainingBalance,
        affordability
    };
};

export { calculateVehicle };
