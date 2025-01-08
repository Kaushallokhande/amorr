import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import { TouchableOpacity } from 'react-native-gesture-handler';
import InterestCapsule from '../InterestSection/InterestCapsule';
import BottomModal from '../BottomModal';

export default function LifeStylePreferencesAdvance() {
    // Implement functionalities, for now everything is just built hard coded for frontend tweeking.
    const [preferences, setPreferences] = useState([
        {query: "Smoking Habits", answer: "", options: ["Option 11", "Option 12", "Option 13", "Option 14"]},
        {query: "Religion", answer: "", options: ["Option 21", "Option 22", "Option 23", "Option 24"]},
        {query: "Pet Preference", answer: "", options: ["Option 31", "Option 32", "Option 33", "Option 34"]},
        {query: "Alcohol Consumption", answer: "", options: ["Option 41", "Option 42", "Option 43", "Option 44"]},
        {query: "Exercise Frequency", answer: "", options: ["Option 51", "Option 52", "Option 53", "Option 54"]},
        {query: "Favourite Weather", answer: "", options: ["Option 61", "Option 62", "Option 63", "Option 64"]},
    ]);

    const [expandedPreference, setExpandedPreference] = useState(-1);
    const [selectedOption, setSelectedOption] = useState("");
    const handleExpandPreference = (index) => {
        if(expandedPreference!=index)
            setExpandedPreference(index);
        else
        {
            setExpandedPreference(-1);
            setSelectedOption("");
        }
    };
    const setModalVisible = (value) => {
        if(!value)
        {
            handleExpandPreference(-1);
        }
    };
    const setPreferenceAnswer = (value) => {
        var obj = preferences;
        obj[expandedPreference].answer = value;
        setPreferences(obj);
    };
    return (
        <View 
            style={{ gap: hp('1.5%') }}
            className="border border-[#CACACA] rounded-2xl p-3">
            {preferences.map((preference, index)=>(
                <View 
                    key={index}
                    className="border border-[#CACACA] rounded-2xl px-4 py-3 flex-col">
                    <TouchableOpacity 
                        onPress={()=>handleExpandPreference(index)}
                        className="flex-row justify-between items-center">
                        <Text
                            style={{fontSize: rf(1.8), color: '#000'}}
                            >{preference.query}</Text>
                        <View className="flex-row items-center">
                            <Text
                                style={{fontSize: rf(1.8), color: '#1D252C'}}
                                >{preference.answer||"Not Set"}
                            </Text>
                            <Icon name="chevron-right" color="black" size={hp('3%')} />
                        </View>
                    </TouchableOpacity>
                    {expandedPreference === index && (
                        <BottomModal
                            finalData={preference.answer}
                            setFinalData={setPreferenceAnswer}
                            sliderContent={preference.options}
                            setStatus={() => setModalVisible(false)}
                            choice='single'
                        />
                    )}
                    {/* {expandedPreference === index && (
                    <View className="flex flex-row flex-wrap mt-2">
                        {preference.options?.map((option, optionIndex) => (
                        <View key={optionIndex}>
                            <InterestCapsule
                            index={optionIndex}
                            interest={option}
                            setSelectedInterest={setSelectedOption}
                            selectedInterest={selectedOption}
                            />
                        </View>
                        ))}
                    </View>
                    )} */}
                </View>
            ))
            }
        </View>
    );
}