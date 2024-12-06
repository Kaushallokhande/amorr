
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  PermissionsAndroid,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import InputField from '../InputField';

type Location = {
  latitude: number;
  longitude: number;
};

interface LocationSelectorProps {
  location: Location | null;
  setLocation: (location: Location) => void;
  city: string;
  setCity: (city: string) => void;
}

const LocationSelector: React.FC<LocationSelectorProps> = ({
  location,
  setLocation,
  city,
  setCity,
}) => {
  // const [city, setCity] = useState('');

  useEffect(() => {
    requestLocationPermission();
  }, []);

  // Function to request location permissions
  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Location permission granted');
          getCurrentLocation();
        } else {
          console.log('Location permission denied');
          Alert.alert(
            'Permission Denied',
            'Location access is required to fetch your current position.',
          );
        }
      } catch (err) {
        console.warn(err);
      }
    } else {
      // For iOS, use react-native-permissions to handle permissions
      const status = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
      if (status !== RESULTS.GRANTED) {
        const response = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        if (response === RESULTS.GRANTED) {
          getCurrentLocation();
        } else {
          Alert.alert(
            'Permission Denied',
            'Location access is required to fetch your current position.',
          );
        }
      } else {
        getCurrentLocation();
      }
    }
  };

  // Function to get current location
  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });
        console.log('Current Location:', latitude, longitude);
      },
      error => {
        console.error(error);
        Alert.alert(
          'Error',
          'Failed to get current location. Please try again.',
        );
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    );
  };

  // Function to handle manual city input
  const handleCityInput = () => {
    if (city.trim() !== '') {
      console.log('Entered City:', city);
    } else {
      Alert.alert('Error', 'Please enter a valid city name.');
    }
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <InputField
        pl="Enter the city you are from"
        handleChange={setCity}
        // handleChange={(value: any) => setCity(value)}
        value={city}
      />

      {location ? (
        null
      ) : (
        <ActivityIndicator
          size="large"
          color="#8A2BE2"
          style={{ marginTop: 20 }}
        />
      )}
    </View>
  );
};

export default LocationSelector;
