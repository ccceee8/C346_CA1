import React, {useState, useEffect} from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View, Alert} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import {datasource, profile} from './Data.js';
import {calculateVehicle} from './Calculator.js';
import {FontAwesome6} from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Save data into AsyncStorage
const storeData = async () => {

    let datastr = JSON.stringify({
        vehicles: datasource,
        profile: profile
    });

    await AsyncStorage.setItem("vehicledata", datastr);
};


const Home = ({navigation}) => {

    const [mydata, setMydata] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const isFocused = useIsFocused();

    const getData = async () => {

        try {

            let datastr =
                await AsyncStorage.getItem("vehicledata");

            if (datastr != null) {

                let jsondata = JSON.parse(datastr);

                datasource.splice(
                    0,
                    datasource.length,
                    ...jsondata.vehicles
                );

                Object.assign(profile, jsondata.profile);
            }

            setMydata([...datasource]);
            setIsLoaded(true);

        } catch (error) {

            console.log("Error loading data:", error);

            Alert.alert(
                "Loading Error",
                "Unable to load saved vehicle data."
            );
        }
    };

    // Refresh data whenever Home becomes focused
    useEffect(() => {
        if (isFocused) {
            getData();
        }
    }, [isFocused]);


    // Calculate available monthly vehicle budget
    const availableBudget =
        profile.monthlyIncome -
        profile.monthlyExpenses -
        profile.monthlyCommitments -
        profile.savingsTarget;

    // Calculate total number of vehicles
    let totalVehicles = 0;

    for (let i = 0; i < mydata.length; i++) {
        totalVehicles += datasource[i].data.length;
    }

    // Format currency
    const formatMoney = (amount) => {
        return "S$" + amount.toLocaleString("en-SG", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // Display each vehicle
    const renderItem = ({item, index, section}) => {

        // Call Calculator.js
        const result = calculateVehicle(item, profile);

        // Check vehicle affordability
        const withinBudget =
            result.affordability === "Within Budget";

        if (!isLoaded) {
            return <Text>Loading...</Text>;}

        return (

            <TouchableOpacity
                style={styles.opacityStyle}
                onPress={() => {

                    navigation.navigate("Edit", {
                        index: index,
                        type: section.title
                    });

                }}
            >

                <Text style={styles.vehicleName}>
                    <FontAwesome6 name="car-side" size={18} color="#1E3A5F"/>
                    {item.brand} {item.model}
                </Text>

                <Text style={styles.textStyle}>
                    Vehicle Price: {formatMoney(item.price)}
                </Text>

                <Text style={styles.textStyle}>
                    Loan Tenure: {item.loanYears} Years
                </Text>

                <Text style={styles.monthlyCostLabel}>
                    Total Monthly Vehicle Cost
                </Text>

                <Text style={styles.monthlyCost}>
                    {formatMoney(result.totalMonthlyCost)}
                </Text>

                <View style={styles.detailRow}>

                    <Text style={styles.detailLabel}>
                        Monthly Instalment
                    </Text>

                    <Text style={styles.detailValue}>
                        {formatMoney(result.monthlyInstalment)}
                    </Text>

                </View>

                <View style={styles.detailRow}>

                    <Text style={styles.detailLabel}>
                        Monthly Running Cost
                    </Text>

                    <Text style={styles.detailValue}>
                        {formatMoney(result.monthlyRunningCost)}
                    </Text>

                </View>

                <View style={styles.detailRow}>

                    <Text style={styles.detailLabel}>
                        Income Percentage
                    </Text>

                    <Text style={styles.detailValue}>
                        {
                            result.incomePercentage === null
                                ? "N/A"
                                : result.incomePercentage.toFixed(2) + "%"
                        }
                    </Text>

                </View>

                <View style={[
                    styles.statusBox,
                    {
                        backgroundColor: withinBudget
                            ? '#E1F3E7'
                            : '#FDE8E7'
                    }
                ]}>

                    <Text style={[
                        styles.statusText,
                        {
                            color: withinBudget
                                ? '#218739'
                                : '#C0392B'
                        }
                    ]}>
                        <FontAwesome6
                            name={withinBudget
                                ? "circle-check"
                                : "circle-xmark"}
                            size={16}
                            color={withinBudget
                                ? "#218739"
                                : "#C0392B"}
                        />
                        {result.affordability}

                    </Text>

                    <Text style={[
                        styles.statusText,
                        {
                            color: withinBudget
                                ? '#218739'
                                : '#C0392B'
                        }
                    ]}>

                        {
                            withinBudget
                                ? formatMoney(result.remainingBalance)
                                + " Remaining"
                                : formatMoney(
                                Math.abs(result.remainingBalance)
                            ) + " Shortfall"
                        }

                    </Text>

                </View>

                <Text style={styles.editText}>
                    Tap to edit vehicle details &gt;
                </Text>

            </TouchableOpacity>
        );
    };

    return (

        <View style={styles.container}>

            <StatusBar/>

            <Text style={styles.title}>
                <FontAwesome6 name = 'car' size={24} color="#1E3A5F"/>
                Vehicle Calculator
            </Text>

            <Text style={styles.subtitle}>
                Compare vehicle costs and affordability.
            </Text>

            {/* Financial Profile Card */}

            <View style={styles.profileCard}>

                <Text style={styles.profileLabel}>
                    <FontAwesome6 name="wallet" size={14} color="#DCE6F2"/>
                    Monthly Net Income
                </Text>

                <Text style={styles.incomeText}>
                    {formatMoney(profile.monthlyIncome)}
                </Text>

                <Text style={styles.profileLabel}>
                    Available Monthly Vehicle Budget
                </Text>

                <Text style={styles.budgetText}>
                    {formatMoney(availableBudget)}
                </Text>

                <TouchableOpacity
                    style={styles.profileButton}
                    onPress={() => {
                        navigation.navigate("Profile");
                    }}
                >

                    <Text style={styles.profileButtonText}>
                        <FontAwesome6 name="user-pen" size={16} color="#1E3A5F"/>
                        Edit Financial Profile
                    </Text>

                </TouchableOpacity>

            </View>

            {/* Add Vehicle Button */}

            <View style={styles.buttonRow}>

                <View style={styles.buttonContainer}>

                    <Button
                        title="+ Add Vehicle"
                        color="#1E3A5F"
                        onPress={() => {
                            navigation.navigate("Add");
                        }}
                    />

                </View>

            </View>

            <Text style={styles.countText}>
                Total Vehicles: {totalVehicles}
            </Text>

            {/* Vehicle SectionList */}

            <SectionList
                sections={mydata}
                renderItem={renderItem}
                extraData={isFocused}

                keyExtractor={(item, index) =>
                    item.brand + "-" +
                    item.model + "-" + index
                }

                renderSectionHeader={({section:{title, bgcolor}}) => (

                    <Text style={[
                        styles.headerText,
                        {backgroundColor: bgcolor}
                    ]}>

                        {title}

                    </Text>

                )}

                renderSectionFooter={({section}) => (

                    section.data.length === 0

                        ? <Text style={styles.emptyText}>
                            No vehicles added.
                        </Text>

                        : null

                )}

                showsVerticalScrollIndicator={false}
                stickySectionHeadersEnabled={false}
            />

            {/* Calculate Summary Button */}

            <View style={styles.summaryContainer}>

                <Button
                    title="Calculate Summary"
                    color="#218739"
                    disabled={totalVehicles === 0}
                    onPress={() => {

                        navigation.navigate("Summary");

                    }}
                />

            </View>

        </View>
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
        marginBottom: 15
    },
    profileCard: {
        backgroundColor: '#1E3A5F',
        borderRadius: 12,
        padding: 20,
        marginBottom: 15
    },
    profileLabel: {
        fontSize: 14,
        color: '#DCE6F2',
        marginBottom: 5
    },
    incomeText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 15
    },
    budgetText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white'
    },
    profileButton: {
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 10,
        marginTop: 15
    },
    profileButtonText: {
        color: '#1E3A5F',
        fontWeight: 'bold',
        textAlign: 'center'
    },
    buttonRow: {
        flexDirection: 'row',
        marginBottom: 15
    },
    buttonContainer: {
        flex: 1,
        margin: 5
    },
    headerText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1E3A5F',
        padding: 12,
        borderRadius: 6,
        marginTop: 10,
        marginBottom: 8
    },
    opacityStyle: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#DDDDDD',
        borderRadius: 10,
        padding: 15,
        marginBottom: 10
    },
    vehicleName: {
        fontSize: 19,
        fontWeight: 'bold',
        color: '#1E3A5F',
        marginBottom: 5
    },
    textStyle: {
        fontSize: 14,
        color: '#666666',
        marginBottom: 5
    },
    monthlyCostLabel: {
        fontSize: 13,
        color: 'gray',
        marginTop: 10
    },
    monthlyCost: {
        fontSize: 25,
        fontWeight: 'bold',
        color: '#1E3A5F',
        marginBottom: 10
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5
    },
    detailLabel: {
        fontSize: 14,
        color: 'gray'
    },
    detailValue: {
        fontSize: 14,
        fontWeight: 'bold'
    },
    statusBox: {
        padding: 10,
        borderRadius: 6,
        marginTop: 10
    },
    statusText: {
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    editText: {
        fontSize: 12,
        color: 'gray',
        textAlign: 'right',
        marginTop: 10
    },
    emptyText: {
        color: 'gray',
        textAlign: 'center',
        padding: 20
    },
    countText: {
        fontSize: 14,
        color: 'gray',
        marginBottom: 5
    },
    summaryContainer: {
        marginTop: 10,
        marginBottom: 15
    }
});

export {storeData};
export default Home;
