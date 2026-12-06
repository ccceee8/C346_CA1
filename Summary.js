import React from 'react';
import {
    StatusBar, View, Text, Button,
    StyleSheet, ScrollView
} from 'react-native';

import {datasource, profile} from './Data.js';
import {calculateVehicle} from './Calculator.js';

const Summary = ({navigation}) => {

    // Format currency
    const formatMoney = (amount) => {
        return "S$" + amount.toLocaleString("en-SG", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // Calculate available monthly vehicle budget
    const availableBudget =
        profile.monthlyIncome -
        profile.monthlyExpenses -
        profile.monthlyCommitments -
        profile.savingsTarget;

    // Initialise variables
    let totalVehicles = 0;
    let newVehicles = 0;
    let usedVehicles = 0;

    let totalMonthlyCost = 0;

    let withinBudgetCount = 0;
    let overBudgetCount = 0;

    // Store all vehicle calculation results
    let vehicleResults = [];

    // Loop through all sections
    for (let i = 0; i < datasource.length; i++) {

        let section = datasource[i];

        // Loop through every vehicle in the section
        for (let j = 0; j < section.data.length; j++) {

            let vehicle = section.data[j];

            // Calculate vehicle costs
            let result = calculateVehicle(vehicle, profile);

            // Increase total vehicle count
            totalVehicles++;

            // Count new and used vehicles
            if (section.title === "New Vehicles") {
                newVehicles++;
            } else {
                usedVehicles++;
            }

            // Add monthly cost
            totalMonthlyCost += result.totalMonthlyCost;

            // Count affordability results
            if (result.affordability === "Within Budget") {
                withinBudgetCount++;
            } else {
                overBudgetCount++;
            }

            // Store vehicle and calculation details
            vehicleResults.push({
                brand: vehicle.brand,
                model: vehicle.model,
                type: section.title,
                price: vehicle.price,
                monthlyInstalment: result.monthlyInstalment,
                monthlyRunningCost: result.monthlyRunningCost,
                totalMonthlyCost: result.totalMonthlyCost,
                remainingBalance: result.remainingBalance,
                incomePercentage: result.incomePercentage,
                affordability: result.affordability
            });

        }
    }

    // Calculate average monthly cost
    let averageMonthlyCost = 0;

    if (totalVehicles > 0) {
        averageMonthlyCost =
            totalMonthlyCost / totalVehicles;
    }

    // Sort vehicles from lowest to highest monthly cost
    vehicleResults.sort((a, b) => {
        return a.totalMonthlyCost - b.totalMonthlyCost;
    });

    // Find lowest and highest cost vehicles
    let lowestVehicle = null;
    let highestVehicle = null;

    if (totalVehicles > 0) {

        lowestVehicle = vehicleResults[0];

        highestVehicle =
            vehicleResults[vehicleResults.length - 1];
    }

    // Calculate affordability percentage
    let affordabilityPercentage = 0;

    if (totalVehicles > 0) {
        affordabilityPercentage =
            (withinBudgetCount / totalVehicles) * 100;
    }

    // Display an empty screen if no vehicles exist
    if (totalVehicles === 0) {

        return (
            <View style={styles.container}>

                <StatusBar/>

                <Text style={styles.title}>
                    Vehicle Summary
                </Text>

                <Text style={styles.emptyText}>
                    No vehicles available for comparison.
                    Please add a vehicle first.
                </Text>

                <Button
                    title="Back to Home"
                    color="#1E3A5F"
                    onPress={() => {
                        navigation.navigate("Home");
                    }}
                />

            </View>
        );
    }

    return (

        <ScrollView style={styles.container}>

            <StatusBar/>

            <Text style={styles.title}>
                Vehicle Summary
            </Text>

            <Text style={styles.subtitle}>
                Compare vehicle costs and monthly affordability.
            </Text>

            {/* Financial Budget */}

            <View style={styles.budgetCard}>

                <Text style={styles.budgetLabel}>
                    Monthly Net Income
                </Text>

                <Text style={styles.budgetAmount}>
                    {formatMoney(profile.monthlyIncome)}
                </Text>

                <Text style={[
                    styles.budgetLabel,
                    {marginTop: 15}
                ]}>
                    Available Monthly Vehicle Budget
                </Text>

                <Text style={styles.budgetAmount}>
                    {formatMoney(availableBudget)}
                </Text>

            </View>

            {/* Overall Vehicle Statistics */}

            <View style={styles.section}>

                <Text style={styles.sectionTitle}>
                    Overall Statistics
                </Text>

                <View style={styles.row}>

                    <View style={styles.statBox}>

                        <Text style={styles.statLabel}>
                            Total Vehicles
                        </Text>

                        <Text style={styles.statValue}>
                            {totalVehicles}
                        </Text>

                    </View>

                    <View style={styles.statBox}>

                        <Text style={styles.statLabel}>
                            New Vehicles
                        </Text>

                        <Text style={styles.statValue}>
                            {newVehicles}
                        </Text>

                    </View>

                    <View style={styles.statBox}>

                        <Text style={styles.statLabel}>
                            Used Vehicles
                        </Text>

                        <Text style={styles.statValue}>
                            {usedVehicles}
                        </Text>

                    </View>

                </View>

            </View>

            {/* Monthly Cost Summary */}

            <View style={styles.section}>

                <Text style={styles.sectionTitle}>
                    Monthly Cost Summary
                </Text>

                <View style={styles.detailRow}>

                    <Text style={styles.detailLabel}>
                        Average Monthly Cost
                    </Text>

                    <Text style={styles.detailValue}>
                        {formatMoney(averageMonthlyCost)}
                    </Text>

                </View>

                <View style={styles.detailRow}>

                    <Text style={styles.detailLabel}>
                        Lowest Monthly Cost
                    </Text>

                    <Text style={[
                        styles.detailValue,
                        {color: '#218739'}
                    ]}>
                        {formatMoney(
                            lowestVehicle.totalMonthlyCost
                        )}
                    </Text>

                </View>

                <View style={styles.detailRow}>

                    <Text style={styles.detailLabel}>
                        Highest Monthly Cost
                    </Text>

                    <Text style={[
                        styles.detailValue,
                        {color: '#C0392B'}
                    ]}>
                        {formatMoney(
                            highestVehicle.totalMonthlyCost
                        )}
                    </Text>

                </View>

            </View>

            {/* Affordability Overview */}

            <View style={styles.section}>

                <Text style={styles.sectionTitle}>
                    Affordability Overview
                </Text>

                <View style={styles.row}>

                    <View style={[
                        styles.statBox,
                        {backgroundColor: '#E1F3E7'}
                    ]}>

                        <Text style={styles.statLabel}>
                            Within Budget
                        </Text>

                        <Text style={[
                            styles.statValue,
                            {color: '#218739'}
                        ]}>
                            {withinBudgetCount}
                        </Text>

                    </View>

                    <View style={[
                        styles.statBox,
                        {backgroundColor: '#FDE8E7'}
                    ]}>

                        <Text style={styles.statLabel}>
                            Over Budget
                        </Text>

                        <Text style={[
                            styles.statValue,
                            {color: '#C0392B'}
                        ]}>
                            {overBudgetCount}
                        </Text>

                    </View>

                </View>

                <View style={styles.progressBackground}>

                    <View style={[
                        styles.progressFill,
                        {
                            width: affordabilityPercentage + "%",
                            backgroundColor: '#218739'
                        }
                    ]}/>

                </View>

                <Text style={styles.percentageText}>
                    {affordabilityPercentage.toFixed(1)}%
                    of vehicles are within your budget.
                </Text>

            </View>

            {/* Lowest Cost Vehicle */}

            <View style={styles.recommendationCard}>

                <Text style={styles.recommendationLabel}>
                    Lowest Monthly Cost Vehicle
                </Text>

                <Text style={styles.recommendationName}>
                    {lowestVehicle.brand} {lowestVehicle.model}
                </Text>

                <Text style={styles.recommendationCost}>
                    {formatMoney(
                        lowestVehicle.totalMonthlyCost
                    )} / month
                </Text>

                <Text style={[
                    styles.statusText,
                    {
                        color:
                            lowestVehicle.affordability ===
                            "Within Budget"
                                ? '#218739'
                                : '#C0392B'
                    }
                ]}>
                    {lowestVehicle.affordability}
                </Text>

                <Text style={[
                    styles.recommendationLabel,
                    {marginTop: 10}
                ]}>
                    {
                        lowestVehicle.remainingBalance >= 0

                            ? formatMoney(
                            lowestVehicle.remainingBalance
                        ) + " remaining per month"

                            : formatMoney(
                            Math.abs(
                                lowestVehicle.remainingBalance
                            )
                        ) + " monthly shortfall"
                    }
                </Text>

                {
                    withinBudgetCount === 0 &&

                    <Text style={[
                        styles.statusText,
                        {color: '#C0392B'}
                    ]}>
                        None of the listed vehicles are
                        within your current budget.
                    </Text>
                }

            </View>

            {/* Vehicle Cost Comparison */}

            <View style={styles.section}>

                <Text style={styles.sectionTitle}>
                    Vehicle Cost Comparison
                </Text>

                <Text style={styles.note}>
                    Ranked from lowest to highest monthly cost.
                </Text>

                {
                    vehicleResults.map((vehicle, index) => {

                        let withinBudget =
                            vehicle.affordability === "Within Budget";

                        // Calculate comparison bar width
                        let barWidth = 0;

                        if (highestVehicle.totalMonthlyCost > 0) {

                            barWidth =
                                (vehicle.totalMonthlyCost /
                                    highestVehicle.totalMonthlyCost) * 100;
                        }

                        return (

                            <View
                                key={index}
                                style={styles.vehicleCard}
                            >

                                <View style={styles.vehicleHeader}>

                                    <View style={styles.rankBox}>

                                        <Text style={styles.rankText}>
                                            {index + 1}
                                        </Text>

                                    </View>

                                    <View style={styles.vehicleInfo}>

                                        <Text style={styles.vehicleName}>
                                            {vehicle.brand} {vehicle.model}
                                        </Text>

                                        <Text style={styles.vehicleType}>
                                            {vehicle.type}
                                        </Text>

                                    </View>

                                </View>

                                <Text style={styles.vehicleCost}>
                                    {formatMoney(
                                        vehicle.totalMonthlyCost
                                    )} / month
                                </Text>

                                <View style={styles.progressBackground}>

                                    <View style={[
                                        styles.progressFill,
                                        {
                                            width: barWidth + "%",
                                            backgroundColor: withinBudget
                                                ? '#218739'
                                                : '#C0392B'
                                        }
                                    ]}/>

                                </View>

                                <View style={styles.detailRow}>

                                    <Text style={styles.detailLabel}>
                                        Monthly Instalment
                                    </Text>

                                    <Text style={styles.detailValue}>
                                        {formatMoney(
                                            vehicle.monthlyInstalment
                                        )}
                                    </Text>

                                </View>

                                <View style={styles.detailRow}>

                                    <Text style={styles.detailLabel}>
                                        Monthly Running Cost
                                    </Text>

                                    <Text style={styles.detailValue}>
                                        {formatMoney(
                                            vehicle.monthlyRunningCost
                                        )}
                                    </Text>

                                </View>

                                <Text style={[
                                    styles.statusText,
                                    {
                                        color: withinBudget
                                            ? '#218739'
                                            : '#C0392B'
                                    }
                                ]}>
                                    {vehicle.affordability}
                                </Text>

                                <Text style={styles.detailLabel}>
                                    {
                                        withinBudget

                                            ? formatMoney(
                                            vehicle.remainingBalance
                                        ) + " remaining"

                                            : formatMoney(
                                            Math.abs(
                                                vehicle.remainingBalance
                                            )
                                        ) + " shortfall"
                                    }
                                </Text>

                            </View>
                        );
                    })
                }

            </View>

            <Text style={styles.note}>
                All results are estimates based on user inputs.
                Vehicles are compared as individual purchase options.
                Loan approval and upfront cash affordability
                are not assessed.
            </Text>

            {/* Back Button */}

            <View style={styles.buttonContainer}>

                <Button
                    title="Back to Home"
                    color="#1E3A5F"
                    onPress={() => {
                        navigation.navigate("Home");
                    }}
                />

            </View>

        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F4F6F8',
        padding: 15
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1E3A5F',
        marginBottom: 5
    },
    subtitle: {
        fontSize: 14,
        color: 'gray',
        marginBottom: 20
    },
    section: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15
    },
    sectionTitle: {
        fontSize: 19,
        fontWeight: 'bold',
        color: '#1E3A5F',
        marginBottom: 15
    },
    budgetCard: {
        backgroundColor: '#1E3A5F',
        borderRadius: 12,
        padding: 20,
        marginBottom: 15
    },
    budgetLabel: {
        fontSize: 14,
        color: '#DCE6F2'
    },
    budgetAmount: {
        fontSize: 30,
        fontWeight: 'bold',
        color: 'white',
        marginTop: 5
    },
    row: {
        flexDirection: 'row'
    },
    statBox: {
        flex: 1,
        backgroundColor: '#F4F6F8',
        borderRadius: 8,
        padding: 12,
        margin: 5
    },
    statLabel: {
        fontSize: 13,
        color: 'gray',
        marginBottom: 8
    },
    statValue: {
        fontSize: 23,
        fontWeight: 'bold',
        color: '#1E3A5F'
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15
    },
    detailLabel: {
        fontSize: 14,
        color: '#666666'
    },
    detailValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1E3A5F'
    },
    progressBackground: {
        height: 15,
        backgroundColor: '#E5E7EB',
        borderRadius: 8,
        overflow: 'hidden',
        marginTop: 8,
        marginBottom: 10
    },
    progressFill: {
        height: '100%',
        borderRadius: 8
    },
    percentageText: {
        fontSize: 14,
        color: 'gray',
        textAlign: 'center'
    },
    recommendationCard: {
        backgroundColor: '#E3EDF7',
        borderRadius: 12,
        padding: 20,
        marginBottom: 15
    },
    recommendationLabel: {
        fontSize: 14,
        color: '#1E3A5F'
    },
    recommendationName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1E3A5F',
        marginTop: 8
    },
    recommendationCost: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1E3A5F',
        marginTop: 10
    },
    vehicleCard: {
        borderBottomWidth: 1,
        borderBottomColor: '#DDDDDD',
        paddingBottom: 15,
        marginBottom: 15
    },
    vehicleHeader: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    rankBox: {
        backgroundColor: '#1E3A5F',
        width: 35,
        height: 35,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10
    },
    rankText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white'
    },
    vehicleInfo: {
        flex: 1
    },
    vehicleName: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#1E3A5F'
    },
    vehicleType: {
        fontSize: 12,
        color: 'gray',
        marginTop: 3
    },
    vehicleCost: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1E3A5F',
        marginTop: 10
    },
    statusText: {
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 5
    },
    emptyText: {
        fontSize: 16,
        color: 'gray',
        textAlign: 'center',
        marginVertical: 30
    },
    note: {
        fontSize: 12,
        color: 'gray',
        marginBottom: 15
    },
    buttonContainer: {
        marginBottom: 30
    }
});

export default Summary;
