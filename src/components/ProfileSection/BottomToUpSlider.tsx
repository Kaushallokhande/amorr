import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Pressable,
  ScrollView,
} from 'react-native';
import InterestSection from '../InterestSection/InterestSection';
import InterestCapsule from '../InterestSection/InterestCapsule';

const BottomToUpSlider = ({
  finalData,
  setFinalData,
  sliderContent,
  setStatus,
  topPosition = 200,
}: any) => {
  const slide = React.useRef(new Animated.Value(300)).current;

  const [data, setData] = useState('');
  const[selectedInterest,setSelectedInterest]=useState([]);
  const slideup = () => {
    Animated.timing(slide, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }).start();
  };

  const slideDown = () => {
    Animated.timing(slide, {
      toValue: topPosition,
      duration: 800,
      useNativeDriver: true,
    }).start();
  };

  const closeModel = () => {
    slideDown();
    setTimeout(() => {
      setStatus(false);
    }, 800);
  };

  React.useEffect(() => {
    console.log('Slider Content:', sliderContent);
    slideup();
  }, []);
  const finalSave = (field : data) => {
    setFinalData({...finalData, [field]: data});
  }

  return (
    <Pressable onPress={closeModel} style={styles.backdrop}>
      <View style={{width: '100%', height: '10%'}}>
        <Animated.View
          style={[styles.bottomsheet, {transform: [{translateY: slide}]}]}>
          <ScrollView>
            <View className="flex flex-row flex-wrap">
              {sliderContent.options?.map((content: any, index: any) => (
                <InterestCapsule
                  key={index}
                  interest={content}
                  data={data}
                  setData={setData}
                  selectedInterest={selectedInterest}
                  setSelectedInterest={setSelectedInterest}
                />
              ))}
            </View>
          </ScrollView>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={finalSave(sliderContent.field, data)}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Pressable>
  );
};

export default BottomToUpSlider;

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    flex: 1,
    top: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  bottomsheet: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f9f9f9',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  contentContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  optionButton: {
    //position:'absolute',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#994ECC', // Blue
    backgroundColor: '#ffffff',
    margin: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  optionText: {
    fontSize: 16,
    color: '#3b82f6', // Blue text
    fontWeight: 'bold',
    textAlign: 'center',
  },
  saveButton: {
    backgroundColor: '#994ECC', // Blue background
    paddingVertical: 12, // Vertical padding for height
    paddingHorizontal: 20, // Horizontal padding for width
    borderRadius: 25, // Rounded corners
    alignItems: 'center', // Center text horizontally
    justifyContent: 'center', // Center text vertically
    shadowColor: '#000', // Shadow for depth effect
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3, // Elevation for Android shadow
    marginTop: 10, // Space from other elements
  },
  saveButtonText: {
    color: '#ffffff', // White text color
    fontSize: 16, // Font size
    fontWeight: 'bold', // Bold font for emphasis
    textTransform: 'uppercase', // Uppercase text for button style
  },
});
