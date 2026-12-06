import React, {useState} from 'react';
import {StatusBar, View, Text, TextInput, Button, StyleSheet, ScrollView, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from './Data.js';
import {storeData} from './Home.js';

const Edit = ({navigation, route}) => {

    // Get original vehicle section
    let originalIndex = 1;

    if (route.params.type === "New Vehicles") {
        originalIndex = 0;
    }

    // Get vehicle index
    const itemIndex = route.params.index;

    // Get original vehicle information
    const vehicle =
        datasource[originalIndex].data[itemIndex];

    // Vehicle Information
    const [brand, setBrand] =
        useState(vehicle.brand);

    const [model, setModel] =
        useState(vehicle.model);

    const [type, setType] =
        useState(route.params.type);

    // Loan Information
    const [price, setPrice] =
        useState(String(vehicle.price));

    const [downPayment, setDownPayment] =
        useState(String(vehicle.downPayment));

    const [interestRate, setInterestRate] =
        useState(String(vehicle.interestRate));

    const [loanYears, setLoanYears] =
        useState(String(vehicle.loanYears));

    // Running Costs
    const [insurance, setInsurance] =
        useState(String(vehicle.insurance));

    const [roadTax, setRoadTax] =
        useState(String(vehicle.roadTax));

    const [fuel, setFuel] =
        useState(String(vehicle.fuel));

    const [parking, setParking] =
        useState(String(vehicle.parking));

    const [erp, setErp] =
        useState(String(vehicle.erp));

    const [maintenance, setMaintenance] =
        useState(String(vehicle.maintenance));

    return (
        <ScrollView
            style={styles.container}
            keyboardShouldPersistTaps="handled"
        >
            <StatusBar/>

            <Text style={styles.title}>
                Edit Vehicle
            </Text>

            <Text style={styles.subtitle}>
                Update vehicle information, loan details
                and running costs.
            </Text>

            {/* Section 1: Vehicle Information */}

            <View style={styles.section}>

                <Text style={styles.sectionTitle}>
                    Vehicle Information
                </Text>

                <Text style={styles.label}>
                    Vehicle Brand
                </Text>

                <TextInput
                    style={styles.input}
                    value={brand}
                    placeholder="e.g. Toyota"
                    onChangeText={(text) => setBrand(text)}
                />

                <Text style={styles.label}>
                    Vehicle Model
                </Text>

                <TextInput
                    style={styles.input}
                    value={model}
                    placeholder="e.g. Corolla Altis"
                    onChangeText={(text) => setModel(text)}
                />

                <Text style={styles.label}>
                    Vehicle Condition
                </Text>

                <View style={styles.pickerContainer}>
                    <Picker
                        selectedValue={type}
                        onValueChange={(value) =>
                            setType(value)}
                    >
                        <Picker.Item
                            label="New Vehicle"
                            value="New Vehicles"
                        />

                        <Picker.Item
                            label="Used Vehicle"
                            value="Used Vehicles"
                        />
                    </Picker>
                </View>

            </View>

            {/* Section 2: Loan Information */}

            <View style={styles.section}>

                <Text style={styles.sectionTitle}>
                    Loan Information
                </Text>

                <Text style={styles.label}>
                    Total Vehicle Price (S$)
                </Text>

                <TextInput
                    style={styles.input}
                    keyboardType="decimal-pad"
                    value={price}
                    onChangeText={(text) => setPrice(text)}
                />

                <Text style={styles.label}>
                    Down Payment (S$)
                </Text>

                <TextInput
                    style={styles.input}
                    keyboardType="decimal-pad"
                    value={downPayment}
                    onChangeText={(text) =>
                        setDownPayment(text)}
                />

                <Text style={styles.label}>
                    Annual Flat Interest Rate (%)
                </Text>

                <TextInput
                    style={styles.input}
                    keyboardType="decimal-pad"
                    value={interestRate}
                    onChangeText={(text) =>
                        setInterestRate(text)}
                />

                <Text style={styles.label}>
                    Loan Tenure
                </Text>

                <View style={styles.pickerContainer}>
                    <Picker
                        selectedValue={loanYears}
                        onValueChange={(value) =>
                            setLoanYears(value)}
                    >
                        <Picker.Item label="1 Year" value="1"/>
                        <Picker.Item label="2 Years" value="2"/>
                        <Picker.Item label="3 Years" value="3"/>
                        <Picker.Item label="4 Years" value="4"/>
                        <Picker.Item label="5 Years" value="5"/>
                        <Picker.Item label="6 Years" value="6"/>
                        <Picker.Item label="7 Years" value="7"/>
                    </Picker>
                </View>

            </View>

            {/* Section 3: Running Costs */}

            <View style={styles.section}>

                <Text style={styles.sectionTitle}>
                    Vehicle Running Costs
                </Text>

                <View style={styles.row}>

                    <View style={styles.column}>

                        <Text style={styles.label}>
                            Annual Insurance (S$)
                        </Text>

                        <TextInput
                            style={styles.input}
                            keyboardType="decimal-pad"
                            value={insurance}
                            onChangeText={(text) =>
                                setInsurance(text)}
                        />

                    </View>

                    <View style={styles.column}>

                        <Text style={styles.label}>
                            Annual Road Tax (S$)
                        </Text>

                        <TextInput
                            style={styles.input}
                            keyboardType="decimal-pad"
                            value={roadTax}
                            onChangeText={(text) =>
                                setRoadTax(text)}
                        />

                    </View>

                </View>

                <View style={styles.row}>

                    <View style={styles.column}>

                        <Text style={styles.label}>
                            Monthly Fuel (S$)
                        </Text>

                        <TextInput
                            style={styles.input}
                            keyboardType="decimal-pad"
                            value={fuel}
                            onChangeText={(text) =>
                                setFuel(text)}
                        />

                    </View>

                    <View style={styles.column}>

                        <Text style={styles.label}>
                            Monthly Parking (S$)
                        </Text>

                        <TextInput
                            style={styles.input}
                            keyboardType="decimal-pad"
                            value={parking}
                            onChangeText={(text) =>
                                setParking(text)}
                        />

                    </View>

                </View>

                <View style={styles.row}>

                    <View style={styles.column}>

                        <Text style={styles.label}>
                            Monthly ERP (S$)
                        </Text>

                        <TextInput
                            style={styles.input}
                            keyboardType="decimal-pad"
                            value={erp}
                            onChangeText={(text) =>
                                setErp(text)}
                        />

                    </View>

                    <View style={styles.column}>

                        <Text style={styles.label}>
                            Monthly Maintenance (S$)
                        </Text>

                        <TextInput
                            style={styles.input}
                            keyboardType="decimal-pad"
                            value={maintenance}
                            onChangeText={(text) =>
                                setMaintenance(text)}
                        />

                    </View>

                </View>

            </View>

            {/* Cancel and Save Buttons */}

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
                        title="Save Changes"
                        color="#1E3A5F"
                        onPress={async () => {

                            // Validate vehicle information
                            if (
                                brand.trim() === "" ||
                                model.trim() === ""
                            ) {
                                Alert.alert(
                                    "Invalid Input",
                                    "Please enter vehicle brand and model."
                                );
                                return;
                            }

                            // Store numeric inputs
                            const values = [
                                price,
                                downPayment,
                                interestRate,
                                loanYears,
                                insurance,
                                roadTax,
                                fuel,
                                parking,
                                erp,
                                maintenance
                            ];

                            // Validate numeric inputs
                            for (let i = 0; i < values.length; i++) {

                                if (
                                    values[i].trim() === "" ||
                                    !Number.isFinite(Number(values[i])) ||
                                    Number(values[i]) < 0
                                ) {
                                    Alert.alert(
                                        "Invalid Input",
                                        "Please enter valid non-negative numbers in all fields."
                                    );
                                    return;
                                }
                            }

                            // Validate vehicle price
                            if (Number(price) <= 0) {
                                Alert.alert(
                                    "Invalid Price",
                                    "Vehicle price must be greater than zero."
                                );
                                return;
                            }

                            // Validate down payment
                            if (
                                Number(downPayment) >
                                Number(price)
                            ) {
                                Alert.alert(
                                    "Invalid Down Payment",
                                    "Down payment cannot exceed vehicle price."
                                );
                                return;
                            }

                            // Create updated vehicle object
                            let item = {
                                brand: brand.trim(),
                                model: model.trim(),
                                price: Number(price),
                                downPayment: Number(downPayment),
                                interestRate: Number(interestRate),
                                loanYears: Number(loanYears),
                                insurance: Number(insurance),
                                roadTax: Number(roadTax),
                                fuel: Number(fuel),
                                parking: Number(parking),
                                erp: Number(erp),
                                maintenance: Number(maintenance)
                            };

                            // Get newly selected section
                            let newIndex = 1;

                            if (type === "New Vehicles") {
                                newIndex = 0;
                            }

                            // Check whether category changed
                            if (originalIndex === newIndex) {

                                // Update existing vehicle
                                datasource[originalIndex]
                                    .data[itemIndex] = item;

                            } else {

                                // Remove from original section
                                datasource[originalIndex]
                                    .data.splice(itemIndex, 1);

                                // Add to new section
                                datasource[newIndex]
                                    .data.push(item);
                            }
                            await storeData();
                            navigation.navigate("Home");
                        }}
                    />

                </View>

            </View>

            {/* Delete Button */}

            <View style={styles.deleteContainer}>

                <Button
                    title="Delete Vehicle"
                    color="#C0392B"
                    onPress={() => {

                        Alert.alert(
                            "Delete Vehicle",
                            "Are you sure you want to delete this vehicle?",
                            [
                                {
                                    text: "No",
                                    style: "cancel"
                                },
                                {
                                    text: "Yes",
                                    style: "destructive",
                                    onPress: async () => {
                                        datasource[originalIndex]
                                            .data.splice(itemIndex, 1);
                                        await storeData();
                                        navigation.navigate("Home");
                                    }
                                }
                            ]
                        );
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
    section: {
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 15,
        marginBottom: 15
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1E3A5F',
        marginBottom: 10
    },
    label: {
        fontSize: 15,
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 5
    },
    input: {
        borderWidth: 1,
        borderColor: '#CCCCCC',
        borderRadius: 8,
        padding: 10,
        backgroundColor: 'white',
        fontSize: 16
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: '#CCCCCC',
        borderRadius: 8
    },
    row: {
        flexDirection: 'row'
    },
    column: {
        flex: 1,
        margin: 5
    },
    buttonRow: {
        flexDirection: 'row',
        marginBottom: 10
    },
    buttonContainer: {
        flex: 1,
        margin: 5
    },
    deleteContainer: {
        margin: 5,
        marginBottom: 30
    }
});

export default Edit;
