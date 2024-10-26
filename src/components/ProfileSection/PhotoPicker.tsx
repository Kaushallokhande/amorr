import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import React from 'react';
import {launchImageLibrary} from 'react-native-image-picker';

export default function PhotoPicker({ childData,UploadedImages, setUploadedImages}) {
  const handleImagePicker = () => {
    launchImageLibrary({mediaType: 'mixed', selectionLimit: 1}, response => {
      if (response.didCancel) {
        Alert.alert('Cancelled', 'Image selection was cancelled');
      } else if (response.errorCode) {
        Alert.alert('Error', response.errorMessage || 'Unknown error occurred');
      } else if (response.assets) {
        const newAssets = response.assets.map(asset => ({
          uri: asset.uri,
          type: asset.type,
          fileName: asset.fileName,
        }));

        const images = newAssets.filter(asset =>
          asset.type.startsWith('image/'),
        );
        // const videos = newAssets.filter(asset =>
        //   asset.type.startsWith('video/'),
        // );

        const totalImages = Math.min(6 - UploadedImages.length, images.length);
        // const totalVideos = Math.min(
        //   2 -
        //     UploadedImages.filter(asset => asset.type.startsWith('video/'))
        //       .length,
        //   videos.length,
        // );

        const updatedImages = [
          ...UploadedImages,
          ...images.slice(0, totalImages),
          // ...videos.slice(0, totalVideos),
        ].slice(0, 6);
        childData(updatedImages);
       // setUploadedImages(updatedImages);
      }
    });
  };

  const handleDelete = (index: any) => {
    const updatedImages = UploadedImages.filter(
      (_: any, i: any) => i !== index,
    );
    setUploadedImages(updatedImages);
  };

  return (
    <View className="flex flex-row flex-wrap justify-center">
      {UploadedImages.map((image, index) => (
        <View key={index} className="m-1 ml-2 mb-2 w-[45%] h-[150] relative">
          {image ? (
            <>
              <Image
                source={image.uri}
                style={{width: '100%', height: '100%', borderRadius: 15}}
                resizeMode="cover"
              />
              <TouchableOpacity
                className="w-8 h-8 absolute top-1 right-1 bg-red-500 rounded-full flex items-center justify-center"
                onPress={() => handleDelete(index)}>
                <Text className="text-white text-[25px]">×</Text>
              </TouchableOpacity>
            </>
          ) : null}
        </View>
      ))}

      {/* Show "+" button if the number of uploaded images is less than 6 */}
      {UploadedImages.length < 6 && (
        <View className="m-1 ml-2 mb-2 w-[45%] h-[150] relative">
          <ScrollView className="border-dashed border-[2px] border-gray-500">
            <TouchableOpacity
              className="w-full h-[145] bg-inputBg2 flex items-center justify-center"
              style={{borderRadius: 15, borderStyle: 'dashed'}}
              onPress={handleImagePicker}>
              <Text className="text-center text-[30px] bg-white leading-tight w-11 rounded-full h-11 flex items-center justify-center text-gray-600">
                +
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      )}
    </View>
  );
}
