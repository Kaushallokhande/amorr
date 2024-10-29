import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, PermissionsAndroid, Platform } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

// Your Google API key here
const GOOGLE_API_KEY = process.env.GMAPS_API_KEY;

const LocationSelector = ({location, setLocation}: any) => {
    // const [location, setLocation] = useState(null);

    useEffect(() => {
        requestLocationPermission();
    }, []);

    // Function to request location permissions
    const requestLocationPermission = async () => {
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
                );
                if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                    console.log('Location permission granted');
                    getCurrentLocation();
                } else {
                    console.log('Location permission denied');
                }
            } catch (err) {
                console.warn(err);
            }
        } else {
            // For iOS, location permissions are requested automatically
            getCurrentLocation();
        }
    };

    // Function to get current location
    const getCurrentLocation = () => {
        Geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                setLocation({ latitude, longitude });
                console.log('Current Location:', latitude, longitude);
            },
            (error) => {
                console.error(error);
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
    };

    return (
        <View style={{ flex: 1, padding: 10 }}>
            <Text style={{ fontSize: 18, marginBottom: 10 }}>
                {location ? `Your Location: (${location.latitude}, ${location.longitude})` : 'Fetching your location...'}
            </Text>

            {/* Google Places Autocomplete Component */}
            <GooglePlacesAutocomplete
                placeholder="Search for a place"
                fetchDetails={true}
                onPress={(data, details = null) => {
                    // 'details' is provided when fetchDetails = true
                    console.log(data, details);
                }}
                query={{
                    key: GOOGLE_API_KEY,
                    language: 'en', // Language for suggestions
                    types: '(cities)', // You can restrict results to specific types of places
                }}
                styles={{
                    textInputContainer: {
                        backgroundColor: '#E8E8E8',
                        borderRadius: 10,
                    },
                    textInput: {
                        height: 38,
                        color: '#5d5d5d',
                        fontSize: 16,
                    },
                    predefinedPlacesDescription: {
                        color: '#1faadb',
                    },
                }}
                enablePoweredByContainer={false}
            />

            <TouchableOpacity
                onPress={getCurrentLocation}
                style={{ marginTop: 20, backgroundColor: '#8A2BE2', padding: 10, borderRadius: 5 }}
            >
                <Text style={{ color: '#FFF' }}>Get Current Location</Text>
            </TouchableOpacity>
        </View>
    );
};

export default LocationSelector;
