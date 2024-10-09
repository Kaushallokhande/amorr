import React from 'react';
import {View, Text, Image, TouchableOpacity, Alert} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import {useState} from 'react';
import {ScrollView} from 'react-native-gesture-handler';
export default function ImagePicker({maxImages,layoutStyle}) {
  const [selectedImages, setSelectedImages] = useState<any[]>([]);
  const handleImagePicker = ({onPhotoUpload}) => {
    launchImageLibrary(
      {mediaType: 'mixed', selectionLimit: 1},
      (response: any) => {
        if (response.didCancel) {
          Alert.alert('Cancelled', 'Image selection was cancelled');
        } else if (response.errorCode) {
          Alert.alert(
            'Error',
            response.errorMessage || 'Unknown error occurred',
          );
        } else if (response.assets) {
          const newAssets = response.assets.map(asset => ({
            uri: asset.uri,
            type: asset.type,
            fileName: asset.fileName,
          }));

          const images = newAssets.filter((asset: any) =>
            asset.type.startsWith('image/'),
          );
          const videos = newAssets.filter((asset: any) =>
            asset.type.startsWith('video/'),
          );

          const totalImages = Math.min(
            6 - selectedImages.length,
            images.length,
          );
          const totalVideos = Math.min(
            2 -
              selectedImages.filter(asset => asset.type.startsWith('video/'))
                .length,
            videos.length,
          );

          const updatedImages = [
            ...selectedImages,
            ...images.slice(0, totalImages),
            ...videos.slice(0, totalVideos),
          ].slice(0, 6);
          setSelectedImages(updatedImages);
        }
      },
    );
  };
  const handleDelete = (index: number) => {
    const updatedImages = selectedImages.filter((_, i) => i !== index);
    setSelectedImages(updatedImages);
};

  return (
    <ScrollView className=" h-full flex-1">
      <View className="w-[90%] mx-auto p-4">
        <View style={layoutStyle} className="">
          {Array.from({length: maxImages}).map((_, index) => {
            const image = selectedImages[index];
            return (
              <View key={index} style={{width:layoutStyle.width,height:layoutStyle.height}} className=" m-1 relative">
                {image ? (
                  <>
                    <Image
                      source={{uri: image.uri}}
                      style={{width: '100%', height: '100%', borderRadius: 15}}
                      resizeMode="cover"
                    />
                    <TouchableOpacity
                      className="w-8 h-8 absolute top-1 right-1 bg-red-500 rounded-full flex items-center justify-center"
                      onPress={() => handleDelete(index)}>
                      <Text className="text-white text-[25px]">×</Text>
                    </TouchableOpacity>
                  </>
                ) : (
                  <ScrollView className="border-dashed  border-[2px] border-gray-500">
                    <TouchableOpacity
                      className="w-full h-[295] bg-inputBg2 flex items-center justify-center "
                      style={{borderRadius: 15, borderStyle: 'dashed'}}
                      onPress={handleImagePicker}>
                      <Text className="text-center text-[30px] bg-white leading-tight w-11 rounded-full h-11 flex items-center justify-center text-gray-600">
                        +
                      </Text>
                    </TouchableOpacity>
                  </ScrollView>
                )}
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}
