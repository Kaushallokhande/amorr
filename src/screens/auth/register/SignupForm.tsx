import React, {useEffect, useState ,useRef} from 'react';
import {View, Text, TextInput, TouchableOpacity, Animated, Image, Keyboard} from 'react-native';
import SignupHome from '../../../../assets/SignupHome.png';
import LinearGradient from 'react-native-linear-gradient';
const FloatingLabelInput = ({ label,placeholder, value, onChangeText, keyboardType, secureTextEntry }) => {
    const [isFocused, setIsFocused] = useState(false);
    const animatedIsFocused = useRef(new Animated.Value(value ? 1 : 0)).current;
  
    useEffect(() => {
      Animated.timing(animatedIsFocused, {
        toValue: isFocused || value ? 1 : 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }, [isFocused, value]);
  
    const labelStyle = {
      position: 'absolute',
      left: 15,
      top: animatedIsFocused.interpolate({
        inputRange: [0, 1],
        outputRange: [18, -15], // Adjusted for better positioning
      }),
      fontSize: animatedIsFocused.interpolate({
        inputRange: [0, 1],
        outputRange: [18, 12],
      }),
      color: animatedIsFocused.interpolate({
        inputRange: [0, 1],
        outputRange: ['gray', 'black'],
      }),
      backgroundColor: '#FFFFFF', // Optional: for better visual effect
      paddingHorizontal: 3,
    };
  
    return (
      <View>
        <Animated.Text style={labelStyle}>
          {label}
        </Animated.Text>
        <TextInput
          className="border border-[#383737] text-black bg-[#FFFFFF] rounded-2xl px-4 py-2 mb-4"
          value={value}

          placeholder={placeholder}
          placeholderTextColor='gray'
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
        />
      </View>
    );
  };
const SignupForm = () => {
    const [checked, setChecked] = React.useState(false);
  const [form, setForm] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
  });

  const handleInputChange = (name, value) => {
    setForm({...form, [name]: value});
  };

  return (
    <View className="flex-1">
      {/* Back Arrow */}
      <TouchableOpacity className="absolute top-4 left-4">
        <Text className="text-2xl">{'<'}</Text>
      </TouchableOpacity>

      {/* Illustration */}
      <View className="items-center mt-5 mb-6">
        <Image source={SignupHome} resizeMode="contain" className="w-65 h-50" />
      </View>

      <View className="px-6  ">
        {/* Title */}
        <Text
          style={{fontSize: 34}}
          className=" text-[#383737] font-semibold text-center mb-2">
          Register Account
        </Text>
        <Text
          className="text-center  text-[#383737] mb-8 ml-1"
          style={{fontSize: 11.5}}>
          Register your account to get started with the app
        </Text>

        {/* Full Name Input */}
        <FloatingLabelInput
         // className="border border-[#383737] bg-[#FFFFFF] rounded-2xl px-4 py-3 mb-4"
          label="Full Name"
          placeholder="Enter your full name"
          value={form.fullName}
          onChangeText={value => handleInputChange('fullName', value)}
        />

        {/* Phone Number Input */}
        <FloatingLabelInput
       //   className="border border-[#383737] bg-[#FFFFFF] rounded-2xl px-4 py-3 mb-4"
         label="Number"
         placeholder="Enter your number"
          //placeholderTextColor="gray"
          value={form.phoneNumber}
          onChangeText={(value) => handleInputChange('phoneNumber', value)}
           keyboardType="numeric"
        />

        {/* Email Address Input */}
        <FloatingLabelInput
          //className="border border-[#383737] bg-[#FFFFFF] text-[#383737] rounded-2xl px-4 py-3 mb-4"
          label="Email Adress"
          placeholder="Email Address"
         // placeholderTextColor="gray"
          
          value={form.email}
          onChangeText={(value) => handleInputChange('email', value)}
         keyboardType="email-address"
       />

        {/* Password Input */}
        <FloatingLabelInput
          //className="border border-[#383737] bg-[#FFFFFF] rounded-2xl px-4 py-3 mb-6"
          label="Create Password"
          placeholder="Create Password"
         // placeholderTextColor="gray"
          value={form.password}
          onChangeText={(value) => handleInputChange('password', value)}
        />

        {/* Terms and Conditions */}
        <View className="flex-row items-center mb-6">
         
          <Text style={{fontSize:12}} className="text-sm text-gray-600 pl-5">
            By creating an account, you are accepting{' '}
            <Text className="font-semibold text-indigo-600">
              Terms & Conditions
            </Text>
          </Text>
        </View>
        {/* Register Button */}
        <TouchableOpacity
          className="shadow"
          style={{
            shadowColor: '#7A00E640', // Replace with your color
            shadowOffset: {width: 0, height: 4},
            shadowOpacity: 0.8,
            shadowRadius: 10,
            elevation: 8,
          }}
          onPress={() => console.log('Register pressed')}>
          <LinearGradient
            className="rounded-2xl"
            colors={['#994ECC', '#5108C4']}
            x={[0, 0]}
            y={[0, 1]}>
            <Text className="text-[#F4F2F6] p-2  text-center text-lg font-semibold">
              Register
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Sign In Link */}
        <View className="flex-row justify-center m-4">
          <Text className="text-gray-500">Already have an account?</Text>
          <TouchableOpacity>
            <Text className="text-indigo-600 ml-1">Sign in</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SignupForm;
