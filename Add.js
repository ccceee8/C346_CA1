import React, {useState} from 'react';
import {StatusBar, View, Text, TextInput,Button, StyleSheet, ScrollView, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from './Data.js';
import {storeData} from './Home.js';

const Add = ({navigation}) => {

    // Vehicle Information
    const [brand, setBrand] = useState("");
    const [model, setModel] = useState("");
    const [type, setType] = useState("New Vehicles");

    // Loan Information
    const [price, setPrice] = useState("");
    const [downPayment, setDownPayment] = useState("");
    const [interestRate, setInterestRate] = useState("");
    const [loanYears, setLoanYears] = useState("5");

    // Running Costs
    const [insurance, setInsurance] = useState("");
    const [roadTax, setRoadTax] = useState("");
    const [fuel, setFuel] = useState("");
    const [parking, setParking] = useState("");
    const [erp, setErp] = useState("");
    const [maintenance, setMaintenance] = useState("");

    return (
        <ScrollView
            style={styles.container}
            keyboardShouldPersistTaps="handled"
        >
            <StatusBar/>

            <Text style={styles.title}>
                Add Vehicle
            </Text>

            <Text style={styles.subtitle}>
                Enter vehicle details to calculate
                your monthly ownership cost.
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
                    placeholder="e.g. Toyota"
                    value={brand}
                    onChangeText={(text) => setBrand(text)}
                />

                <Text style={styles.label}>
                    Vehicle Model
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="e.g. Corolla Altis"
                    value={model}
                    onChangeText={(text) => setModel(text)}
                />

                <Text style={styles.label}>
                    Vehicle Condition
                </Text>

                <View style={styles.pickerContainer}>
                    <Picker
                        selectedValue={type}
                        onValueChange={(value) => setType(value)}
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
                    placeholder="e.g. 80000"
                    value={price}
                    onChangeText={(text) => setPrice(text)}
                />

                <Text style={styles.label}>
                    Down Payment (S$)
                </Text>

                <TextInput
                    style={styles.input}
                    keyboardType="decimal-pad"
                    placeholder="e.g. 32000"
                    value={downPayment}
                    onChangeText={(text) => setDownPayment(text)}
                />

                <Text style={styles.label}>
                    Annual Flat Interest Rate (%)
                </Text>

                <TextInput
                    style={styles.input}
                    keyboardType="decimal-pad"
                    placeholder="e.g. 2.78"
                    value={interestRate}
                    onChangeText={(text) => setInterestRate(text)}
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
                            placeholder="1500"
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
                            placeholder="750"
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
                            placeholder="300"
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
                            placeholder="120"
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
                            placeholder="50"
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
                            placeholder="100"
                            value={maintenance}
                            onChangeText={(text) =>
                                setMaintenance(text)}
                        />

                    </View>

                </View>

            </View>

            {/* Buttons */}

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
                        title="Add Vehicle"
                        color="#1E3A5F"
                        onPress={async () => {

                            // Check vehicle information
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

                            // Store numeric inputs in an array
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

                            // Check numeric inputs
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

                            // Check vehicle price
                            if (Number(price) <= 0) {
                                Alert.alert(
                                    "Invalid Price",
                                    "Vehicle price must be greater than zero."
                                );
                                return;
                            }

                            // Check down payment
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

                            // Create vehicle object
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

                            // Select the correct section
                            let indexnum = 1;

                            if (type === "New Vehicles") {
                                indexnum = 0;
                            }

                            // Add vehicle to datasource
                            datasource[indexnum].data.push(item);
                            await storeData();

                            // Return to Home Screen
                            navigation.navigate("Home");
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
        marginBottom: 30
    },
    buttonContainer: {
        flex: 1,
        margin: 5
    }
});

export default Add;
