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

export default function PhotoPicker({ finalData,setFinalData, childData,UploadedImages, setUploadedImages}) {
  const{userPhotos} = finalData;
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

        const totalImages = Math.min(6 - userPhotos.length, images.length);
        // const totalVideos = Math.min(
        //   2 -
        //     UploadedImages.filter(asset => asset.type.startsWith('video/'))
        //       .length,
        //   videos.length,
        // );

        const updatedPhotos = [
          ...userPhotos,
          ...images.slice(0, totalImages),
          // ...videos.slice(0, totalVideos),
        ].slice(0, 6);
        setFinalData({...finalData, userPhotos: updatedPhotos});
      }
    });
  };

  const handleDelete = (index: any) => {
    const updatedImages = userPhotos.filter((_: any, i: any) => i !== index);
    setFinalData({...finalData, userPhotos: updatedImages});
  };

  return (
    <View className="flex flex-row flex-wrap justify-center">
      {userPhotos.map((image, index) => (
        <View key={index} className="m-1 ml-2 mb-2 w-[45%] h-[150] relative">
          {image.url ? (
            <>
              <Image
                source={image.url}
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
      {userPhotos.length < 6 && (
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
