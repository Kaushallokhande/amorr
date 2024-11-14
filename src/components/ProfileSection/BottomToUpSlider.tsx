import React, { useState, useEffect, useRef } from 'react';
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
import SingleSelectionCapsule from '../SingleSelectionCapsule';

const BottomToUpSlider = ({
  finalData,
  setFinalData,
  sliderContent,
  setStatus,
  topPosition = 200,
}) => {
  const slide = useRef(new Animated.Value(300)).current;
  const [select, setSelect] = useState('');
  const [selectedInterest, setSelectedInterest] = useState([]);

  useEffect(() => {
    console.log('Slider Content:', sliderContent);
    slideUp();
  }, []);

  const slideUp = () => {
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

  const finalSave = (field, select) => {
    const shortSelect = select === "male" ? 'm' : select === "female" ? 'f' : select;
    setFinalData((prevData) => {
      const updatedData = { ...prevData, [field]: shortSelect };
      console.log(updatedData);  // Immediate access to updated data
      return updatedData;
    });
    closeModel();
  };
  

  return (
    <Pressable onPress={closeModel} style={styles.backdrop}>
      <View style={{ width: '100%', height: '10%' }}>
        <Animated.View style={[styles.bottomSheet, { transform: [{ translateY: slide }] }]}>
          <ScrollView>
            <View style={styles.contentContainer}>
              {sliderContent.options?.map((content, index) => (
                <SingleSelectionCapsule
                  key={index}
                  index={index}
                  select={select}
                  setSelect={setSelect}
                  options={content}
                />
              ))}
            </View>
          </ScrollView>
          <TouchableOpacity style={styles.saveButton} onPress={() => finalSave(sliderContent.field, select)}>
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
  bottomSheet: {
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
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#994ECC',
    backgroundColor: '#ffffff',
    margin: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  optionText: {
    fontSize: 16,
    color: '#3b82f6',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  saveButton: {
    backgroundColor: '#994ECC',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
    marginTop: 10,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});
