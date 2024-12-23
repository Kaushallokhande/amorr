import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView
} from 'react-native';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import BackButton from '../../../components/BackButton.tsx';
import ForgotPassImageComp from '../../../AssetsComponents/ForgotPassImageComp.tsx';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

const EmailInputForgotPassPage = ({ navigation }: any) => {
  const [email, setEmail] = useState('');

  const handleSendOtp = () => {
      if(email.length == 0)
        Alert.alert("Invalid Input","Enter Email ID to Continue !");
      else if( validateEmail(email)==false )
        Alert.alert("Invalid Input","Entered Email ID is of Invalid Format !");
      else if( validateEmail(email) )
        Alert.alert("Notice","Thanks for trying, but this feature is under Development for Now !");
      else
        Alert.alert("Error","Something is wrong !");
  };

  const validateEmail = (inputEmail) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email format regex
    if (emailRegex.test(inputEmail)) {
      return true;
    } else {
      return false;
    }
  };

  const handleEmailChange = (value) => {
    if( value.length < 100 )
        setEmail(value);
  };

  return (
    <ScrollView className="bg-white">
      <View
        className="flex-col justify-between"
        style={{
            paddingTop: hp('5%'),
            paddingBottom: hp('5%'),
            paddingLeft: wp('6%'),
            paddingRight: wp('6%'),
            height: hp('95%')
        }}>
        <BackButton navigation={navigation} />
        <View
            className="flex-1 mx-auto"
            style={{
                gap: hp('5%'),
                marginTop: hp('4%') ,
                height: hp('60%')
            }}>
            <View className="mx-auto">
              <ForgotPassImageComp height={hp('30%')} width={wp('80%')} />
            </View>
            <View className="pb-[40px] gap-[20px]">

              <Text className="font-semibold text-center text-black"  style={{ fontSize: rf(3.5)}}>
                Forgot Password
              </Text>

              <View className="flex flex-row justify-center space-x-4">
                <InputField
                    pl="Enter Your Email"
                    handleChange={(value: any) => handleEmailChange(value)}
                    value={email}
                  />
              </View>
            </View>
        </View>

        <View className="absolute bottom-5 left-5 right-5">
          <AuthButton btnLabel="Send OTP" onPress={handleSendOtp} navTo="" />
        </View>

      </View>

    </ScrollView>
  );
};

export default EmailInputForgotPassPage;
