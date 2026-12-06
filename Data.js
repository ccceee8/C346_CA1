const datasource = [
    {
        title: "New Vehicles",
        bgcolor: "skyblue",
        data: []
    },
    {
        title: "Used Vehicles",
        bgcolor: "khaki",
        data: [
            {
                brand: "Toyota",
                model: "Corolla Altis",
                price: 80000,
                downPayment: 32000,
                interestRate: 2.78,
                loanYears: 5,
                insurance: 1500,
                roadTax: 750,
                fuel: 300,
                parking: 120,
                erp: 50,
                maintenance: 100
            }
        ]
    }
];

const profile = {
    monthlyIncome: 5000,
    monthlyExpenses: 1500,
    monthlyCommitments: 500,
    savingsTarget: 1000
};

export { datasource, profile };