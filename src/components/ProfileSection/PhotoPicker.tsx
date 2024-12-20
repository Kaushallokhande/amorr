import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import ImageCropPicker from 'react-native-image-crop-picker';
import React, {useEffect, useState} from 'react';
import {launchImageLibrary} from 'react-native-image-picker';
import {getCurUser} from '../../util/getUser';
import axios from 'axios';
import callApi from '../../util/api';

export default function PhotoPicker({
  navigation,
  finalData,
  setFinalData,
  childData,
  UploadedImages,
  setUploadedImages,
}) {
  const {userPhotos} = finalData;
  console.log(userPhotos);
  const [curUser, setCurUser] = useState<any[]>();
  const [userID, setUserID] = useState<any[]>();
  const [selectedImages, setSelectedImages] = useState<any[]>(userPhotos);
  useEffect(() => {
    const getUser = async () => {
      const user = await getCurUser();
      setCurUser(user);
      setUserID(user._id);
    };
    getUser();
  }, []);

  const handleImagePicker = async (index: number) => {
    try {
      const croppedImage = await ImageCropPicker.openPicker({
        mediaType: 'photo',
        cropping: true,
        croppingCircleOverlay: index === 1 ? true : false,
        freeStyleCropEnabled: true,
        width: 400,
        height: 400,
      });
      uploadImage(croppedImage);
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Failed to select or upload the image');
    }
  };
  const uploadImage = async (image: any) => {
    const formData = new FormData();
    console.log(image.path);
    formData.append('image', {
      uri: image.path,
      type: image.mime,
      name: image.filename,
    });
    formData.append('amorrID', `${curUser?.amorrID}`);

    try {
      console.log('formData', formData);
      const response = await axios.post(
        'http://192.168.255.48:8005/api/bunny/upload',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      console.log('Upload Result:', response?.data?.fileUp);

      const fileUrl = response?.data?.fileUp; // Ensure valid response
      if (fileUrl) {
        setSelectedImages(prevImages => [
          ...(Array.isArray(prevImages) ? prevImages : []),
          {url: fileUrl, label: 'userPhoto'},
        ]);
        console.log('Selected Images:', selectedImages);

        setFinalData(prev => ({
          ...prev,
          userPhotos: [
            ...(Array.isArray(selectedImages) ? selectedImages : []),
          ],
        }));
      } else {
        console.error('Invalid file URL from response:', response);
        Alert.alert('Error', 'Image upload failed. Please try again.');
      }
    } catch (error) {
      console.error('Upload failed:', error);
      Alert.alert('Error', 'Failed to upload image');
    }
  };

  const handleDelete = (index: number) => {
    const updatedImages = selectedImages.filter((_, i) => i !== index);
    setSelectedImages(updatedImages);
  };

  return (
    <View className="w-[90%] mx-auto p-4">
      <View className="flex flex-row flex-wrap justify-center">
        {Array.from({length: 6}).map((_, index) => {
          const image = selectedImages[index];
          return (
            <View key={index} className="w-[45%] h-[150px] m-1 relative">
              {image ? (
                <View className="relative">
                  {/* {imgLabel(index) && (
                    <Text className="absolute px-2 top-2 left-2 rounded text-black bg-[#00000020] z-20">
                      {imgLabel(index)}
                    </Text>
                  )} */}
                  <Image
                    source={{uri: image.url}} // Updated to use `uri`
                    style={{width: '100%', height: '100%', borderRadius: 15}}
                    resizeMode="cover"
                  />
                  <TouchableOpacity
                    className="w-8 h-8 absolute top-1 right-1 bg-red-500 rounded-full flex items-center justify-center"
                    onPress={() => handleDelete(index)}>
                    <Text className="text-white text-[25px]">×</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View className="border-dashed relative border-[2px] border-gray-500">
                  {/* {imgLabel(index) && (
                    <Text className="absolute text-black px-2 top-2 left-2 rounded bg-[#00000020] z-20">
                      {imgLabel(index)}
                    </Text>
                  )} */}
                  <TouchableOpacity
                    className="w-full h-full bg-inputBg2 flex items-center justify-center relative"
                    style={{borderRadius: 15, borderStyle: 'dashed'}}
                    onPress={() => handleImagePicker(index)}>
                    <Text className="text-center text-[30px] bg-white leading-tight w-11 rounded-full h-11 flex items-center justify-center text-gray-600">
                      +
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}
