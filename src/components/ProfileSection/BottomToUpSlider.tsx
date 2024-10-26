import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Pressable,
  ScrollView,
} from 'react-native';

const BottomToUpSlider = ({sliderContent, setStatus}: any) => {
  const slide = React.useRef(new Animated.Value(300)).current;

  const slideup = () => {
    Animated.timing(slide, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }).start();
  };

  const slideDown = () => {
    Animated.timing(slide, {
      toValue: 300,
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

  return (
    <Pressable onPress={closeModel} style={styles.backdrop}>
      <Pressable style={{width: '100%', height: '40%'}}>
        <Animated.View
          style={[styles.bottomsheet, {transform: [{translateY: slide}]}]}>
          <ScrollView>
            <View style={styles.contentContainer}>
              {sliderContent &&
                sliderContent.map(
                  (
                    content:
                      | string
                      | number
                      | boolean
                      | React.ReactElement<
                          any,
                          string | React.JSXElementConstructor<any>
                        >
                      | Iterable<React.ReactNode>
                      | React.ReactPortal
                      | null
                      | undefined,
                    index: React.Key | null | undefined,
                  ) => {
                    return (
                      <TouchableOpacity key={index} style={styles.optionButton}>
                        <Text style={styles.optionText}>{content}</Text>
                      </TouchableOpacity>
                    );
                  },
                )}
            </View>
          </ScrollView>
          <TouchableOpacity style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </Animated.View>
      </Pressable>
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
