# Vehicle Calculator App

Vehicle Calculator is a mobile application built using React Native and Expo. It helps users estimate vehicle ownership costs, manage new and used vehicle records, and compare vehicle affordability based on their personal financial profile. The app calculates monthly loan instalments, running costs and available budgets in Singapore dollars (S$).
## Demo video
[C346_24003546_LiewChengEn_CA1_DemoVideo.mp4](C346_24003546_LiewChengEn_CA1_DemoVideo.mp4)

## Screenshots
Home Page
![Screenshot 2026-12-06 235051.png](Screenshot%202026-12-06%20235051.png)
Financial Profile Page
![Screenshot 2026-12-06 235131.png](Screenshot%202026-12-06%20235131.png)
Add Vehicle Page
![Screenshot 2026-12-06 235143.png](Screenshot%202026-12-06%20235143.png)
Edit Vehicle Page
![Screenshot 2026-12-06 235204.png](Screenshot%202026-12-06%20235204.png)
Summary Dashboard
![Screenshot 2026-12-06 235228.png](Screenshot%202026-12-06%20235228.png)
Vehicle Cost Comparison
![Screenshot 2026-12-06 235238.png](Screenshot%202026-12-06%20235238.png)
## Features
- Vehicle categories: Displays vehicle records in separate New Vehicles and Used Vehicles sections using SectionList.
- Add vehicle: Allows users to enter vehicle details, purchase price, loan information and running costs.
- Edit vehicle: Allows users to update existing vehicle information.
- Delete vehicle: Displays a confirmation alert before deleting a vehicle.
- Colours and icons: Uses vehicle icons and colour-coded affordability indicators to make information easier to understand.
- Automatic loan calculation: Calculates the loan amount, flat-rate interest, total repayment and monthly instalment.
- Running cost calculation: Calculates monthly insurance, road tax, fuel, parking, ERP and maintenance costs.
- Financial profile: Allows users to enter monthly net income, expenses, financial commitments and savings target.
- Affordability analysis: Calculates the available vehicle budget, remaining monthly balance and whether each vehicle is within or over budget.
- Summary dashboard: Displays vehicle counts, average monthly cost, lowest and highest monthly costs, and affordability statistics.
- Vehicle cost comparison: Ranks vehicles from lowest to highest monthly cost and displays dynamic comparison bars.
- Input validation: Prevents empty or invalid inputs, negative costs, zero vehicle prices and down payments exceeding the vehicle price.
- Dynamic category changing: Allows users to move an existing vehicle between the new and used vehicle categories.
- Persistent local storage: Saves vehicle records and the financial profile using AsyncStorage so that saved information remains available after reopening the app.*Saved on your phone:** your list stays, even after you close the app.


## Technologies Used
- React Native
- Expo
- JavaScript
- React Navigation
- AsyncStorage
- React Native Picker
- Expo Vector Icons