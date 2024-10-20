import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
const AuthButton = ({ btnLabel, navTo, navigation, onPress }: any) => {
    return (
        <View className="w-full">
            {/* <View className='w-full px-6 h-full py-[60px] flex flex-col justify-between'> */}
                <TouchableOpacity
                    className="shadow w-full"
                    style={{
                        shadowColor: '#7A00E640', // Replace with your color
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.8,
                        shadowRadius: 10,
                        elevation: 8,
                    }}
                    onPress={() => {navTo === "" ? onPress() : navigation.navigate(navTo)}}>
                    <LinearGradient
                        className="rounded-xl"
                        colors={['#994ECC', '#5108C4']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}>
                        <Text className="p-3 text-xl text-center text-[#FFFFFF]">{btnLabel}</Text>
                    </LinearGradient>
                </TouchableOpacity>
            {/* </View> */}
        </View>
    );
};
export default AuthButton;
