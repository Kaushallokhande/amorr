import {useRef} from 'react';
import {Animated, PanResponder, TouchableOpacity} from 'react-native';
import UserConvo from '../../../components/DMPage/UserConvo';

export function SwipeableMessage({
  message,
  isReply,
  setIsReply,
  onSelectMessage,
  clearSelectedMessage,
  isSelected,
  sessionId,
  requestTime,
}) {
  const translateX = useRef(new Animated.Value(0)).current;

  // Set up PanResponder
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        // Enable responder if horizontal swipe is detected
        return Math.abs(gestureState.dx) > Math.abs(gestureState.dy);
      },
      onPanResponderMove: Animated.event([null, {dx: translateX}], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < -50) {
          // Right swipe detected
          onSelectMessage(message);
          setIsReply(!isReply);
        }
        // Reset position
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      },
    }),
  ).current;

  const animatedStyle = {
    transform: [{translateX}],
  };
  return (
    <Animated.View style={animatedStyle} {...panResponder.panHandlers}>
      <TouchableOpacity onPress={clearSelectedMessage}>
        <UserConvo
          convo={message}
          onSelect={onSelectMessage}
          isSelected={isSelected}
          sessionId={sessionId}
          requestTime={requestTime}
        />
      </TouchableOpacity>
    </Animated.View>
  );
}
