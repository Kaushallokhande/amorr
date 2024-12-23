import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import Icon from 'react-native-vector-icons/MaterialIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

const PromptTextarea = ({ prompt, onChange }: any) => {
    const [open, setOpen] = useState(false);
    const [answer, setAnswer] = useState('');
    const maxChars = 100;

    const handleInputChange = (text: string) => {
        if (text.length <= maxChars) {
            setAnswer(text);
            onChange(text);
        }
    };

    return (
        <View className="w-full mb-3">
            <TouchableOpacity
                className={`bg-lightBlue rounded-xl ${open ? "pt-1 px-3 pb-3" : "p-3"} mb-1`}
                onPress={() => setOpen(!open)}
            >
                <View className="p-2 text-defaultText flex flex-row w-full justify-between">
                    <Text 
                        style={{fontFamily: 'Satoshi', fontSize: rf(2.2)}}
                        className="text-defaultText">{prompt || "Select a Prompt"}</Text>
                    {/* <Text className="text-defaultText"> {">"} </Text> */}
                    <View className="px-1">
                        <Icon name="chevron-right" color={'#3B3535'} size={hp('3.5%')} />
                    </View>
                </View>

                {open && (
                    <>
                        <TextInput
                            className="text-defaultText bg-inputBg2 rounded-xl p-3"
                            multiline
                            placeholder="Type your answer here..."
                            placeholderTextColor="gray"
                            onChangeText={handleInputChange}
                            value={answer}
                            style={styles.textInput}
                        />
                        <Text
                            style={[
                                styles.charCount,
                                {fontSize: rf(1.7)},
                                answer.length > maxChars ? { color: 'red' } : { color: 'gray' }
                            ]}
                        >
                            {answer.length}/{maxChars}
                        </Text>
                    </>
                )}
            </TouchableOpacity>
        </View>
    );
};

export default PromptTextarea;
const styles = StyleSheet.create({
    textInput: {
        height: 70,
        textAlignVertical: 'top',
    },
    charCount: {
        alignSelf: 'flex-end',
        marginTop: 5,
    },
});