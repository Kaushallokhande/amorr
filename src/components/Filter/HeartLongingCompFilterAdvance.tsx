import { View, Text } from 'react-native'
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import { TouchableOpacity } from 'react-native-gesture-handler';
import TickedCheckBoxComp from '../../AssetsComponents/General/TickedCheckBoxComp';
import UntickedCheckBoxComp from '../../AssetsComponents/General/UntickedCheckBoxComp';

export default function HeartLongingCompFilterAdvance() {
    // Implement functionalities, for now everything is just built hard coded for frontend tweeking.
    const [heartLongingForQueries, setHeartLongingForQueries] = useState([
        {query: "Life Long Partner", choice: false},
        {query: "Long Term Relationship", choice: false},
        {query: "Short Term Relationship", choice: false},
    ]);
    const handleTickSelection = (index) => {
        setHeartLongingForQueries((prevQueries) =>
            prevQueries.map((item, idx) =>
                idx === index ? { ...item, choice: !item.choice } : item
            )
        );
    };

    return (
        <View 
            style={{ gap: hp('1.5%') }}
            className="border border-[#CACACA] rounded-2xl p-3">
            {heartLongingForQueries.map((heartLongingForQuery, index)=>(
                <View 
                    key={index}
                    className="border border-[#CACACA] rounded-2xl px-4 py-3 flex-col">
                    <View
                        className="flex-row justify-between items-center">
                        <Text
                            style={{fontSize: rf(1.8), color: '#000'}}
                            >{heartLongingForQuery.query}
                        </Text>
                        <TouchableOpacity 
                            onPress={()=>handleTickSelection(index)}
                            className="flex-row items-center">
                            { heartLongingForQuery.choice 
                                ? <TickedCheckBoxComp height={hp('2%')} width={hp('2%')} />
                                : <UntickedCheckBoxComp height={hp('2%')} width={hp('2%')} />}
                        </TouchableOpacity>
                    </View>
                </View>
            ))
            }
        </View>
    );
}