import React, {useState} from 'react';
import {View, Text, TextInput, Button, StyleSheet, Alert, ScrollView} from 'react-native';
import {profile} from './Data.js';
import {storeData} from './Home.js';

const Profile = ({navigation}) => {

    const [income, setIncome] =
        useState(String(profile.monthlyIncome));

    const [expenses, setExpenses] =
        useState(String(profile.monthlyExpenses));

    const [commitments, setCommitments] =
        useState(String(profile.monthlyCommitments));

    const [savings, setSavings] =
        useState(String(profile.savingsTarget));

    const availableBudget =
        Number(income) -
        Number(expenses) -
        Number(commitments) -
        Number(savings);

    return (
        <ScrollView style={styles.container}>

            <Text style={styles.title}>
                Financial Profile
            </Text>

            <Text style={styles.subtitle}>
                Enter your monthly financial information
                to calculate your vehicle budget.
            </Text>

            <Text style={styles.label}>
                Monthly Net Income (S$)
            </Text>

            <TextInput
                style={styles.input}
                value={income}
                keyboardType="decimal-pad"
                placeholder="Enter monthly income"
                onChangeText={(text) => setIncome(text)}
            />

            <Text style={styles.description}>
                Your monthly take-home salary.
            </Text>

            <Text style={styles.label}>
                Monthly Living Expenses (S$)
            </Text>

            <TextInput
                style={styles.input}
                value={expenses}
                keyboardType="decimal-pad"
                placeholder="Enter monthly expenses"
                onChangeText={(text) => setExpenses(text)}
            />

            <Text style={styles.description}>
                Food, utilities, rent and daily expenses.
            </Text>

            <Text style={styles.label}>
                Existing Monthly Commitments (S$)
            </Text>

            <TextInput
                style={styles.input}
                value={commitments}
                keyboardType="decimal-pad"
                placeholder="Enter monthly commitments"
                onChangeText={(text) => setCommitments(text)}
            />

            <Text style={styles.description}>
                Existing loans and other fixed payments.
            </Text>

            <Text style={styles.label}>
                Monthly Savings Target (S$)
            </Text>

            <TextInput
                style={styles.input}
                value={savings}
                keyboardType="decimal-pad"
                placeholder="Enter monthly savings target"
                onChangeText={(text) => setSavings(text)}
            />

            <Text style={styles.description}>
                Amount you wish to save every month.
            </Text>

            <View style={styles.budgetBox}>

                <Text style={styles.budgetLabel}>
                    Available Monthly Vehicle Budget
                </Text>

                <Text style={[
                    styles.budgetAmount,
                    {
                        color: availableBudget >= 0
                            ? 'green' : 'red'
                    }
                ]}>
                    {
                        Number.isFinite(availableBudget)
                            ? "S$" + availableBudget.toFixed(2)
                            : "Invalid Input"
                    }
                </Text>

            </View>

            <View style={styles.buttonRow}>

                <View style={styles.buttonContainer}>
                    <Button
                        title="Cancel"
                        color="gray"
                        onPress={() => {
                            navigation.navigate("Home");
                        }}
                    />
                </View>

                <View style={styles.buttonContainer}>
                    <Button
                        title="Save Profile"
                        color="#1E3A5F"
                        onPress={async () => {

                            // Check for empty input
                            if (
                                income.trim() === "" ||
                                expenses.trim() === "" ||
                                commitments.trim() === "" ||
                                savings.trim() === ""
                            ) {
                                Alert.alert(
                                    "Invalid Input",
                                    "Please fill in all fields."
                                );
                                return;
                            }

                            // Check for invalid numbers
                            if (
                                !Number.isFinite(Number(income)) ||
                                !Number.isFinite(Number(expenses)) ||
                                !Number.isFinite(Number(commitments)) ||
                                !Number.isFinite(Number(savings))
                            ) {
                                Alert.alert(
                                    "Invalid Input",
                                    "Please enter valid numbers."
                                );
                                return;
                            }

                            // Check for negative values
                            if (
                                Number(income) <= 0 ||
                                Number(expenses) < 0 ||
                                Number(commitments) < 0 ||
                                Number(savings) < 0
                            ) {
                                Alert.alert(
                                    "Invalid Input",
                                    "Income must be greater than zero and other values cannot be negative."
                                );
                                return;
                            }

                            // Update profile in Data.js
                            profile.monthlyIncome = Number(income);
                            profile.monthlyExpenses = Number(expenses);
                            profile.monthlyCommitments = Number(commitments);
                            profile.savingsTarget = Number(savings);

                            await storeData();

                            Alert.alert(
                                "Success",
                                "Financial profile updated successfully.",
                                [
                                    {
                                        text: "OK",
                                        onPress: () => {
                                            navigation.navigate("Home");
                                        }
                                    }
                                ]
                            );
                        }}
                    />
                </View>

            </View>

        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F4F6F8',
        padding: 20
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1E3A5F',
        marginBottom: 10
    },
    subtitle: {
        fontSize: 14,
        color: 'gray',
        marginBottom: 20
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 15,
        marginBottom: 8
    },
    input: {
        borderWidth: 1,
        borderColor: '#CCCCCC',
        borderRadius: 8,
        backgroundColor: 'white',
        padding: 12,
        fontSize: 16
    },
    description: {
        fontSize: 12,
        color: 'gray',
        marginTop: 5
    },
    budgetBox: {
        backgroundColor: '#E3EDF7',
        borderRadius: 10,
        padding: 20,
        marginTop: 25,
        marginBottom: 20
    },
    budgetLabel: {
        fontSize: 16,
        color: '#1E3A5F'
    },
    budgetAmount: {
        fontSize: 30,
        fontWeight: 'bold',
        marginTop: 10
    },
    buttonRow: {
        flexDirection: 'row',
        marginTop: 10
    },
    buttonContainer: {
        flex: 1,
        margin: 5
    }
});

export default Profile;
