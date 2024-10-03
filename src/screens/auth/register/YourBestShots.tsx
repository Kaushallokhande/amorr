
// import React, { useState } from 'react';
// import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
// import { launchImageLibrary } from 'react-native-image-picker';
// import AuthButton from '../../../components/AuthButton';

// export default function YourBestShots({ navigation }: any) {
//     const [selectedImages, setSelectedImages] = useState<any[]>([]);

//     const handleImagePicker = () => {
//         launchImageLibrary(
//             { mediaType: 'photo', selectionLimit: 6 },
//             (response) => {
//                 if (response.didCancel) {
//                     Alert.alert('Cancelled', 'Image selection was cancelled');
//                 } else if (response.errorCode) {
//                     Alert.alert('Error', response.errorMessage || 'Unknown error occurred');
//                 } else if (response.assets) {
//                     // Set the selected images (limited to 6)
//                     const newImages = response.assets.map(asset => ({
//                         uri: asset.uri,
//                         type: asset.type,
//                         fileName: asset.fileName,
//                     }));
//                     setSelectedImages([...selectedImages, ...newImages].slice(0, 6));
//                 }
//             }
//         );
//     };

//     return (
//         <View className="h-full flex-1 py-[50px]">
//             <View className="mt-[50px]">
//                 <Text
//                     style={{ fontFamily: 'Satoshi' }}
//                     className="text-[40px] font-bold text-center text-gray-800">
//                     Show Us Your Best Shots!
//                 </Text>
//                 <Text className="text-center text-defaultText mx-auto p-2 w-[90%]">
//                     Upload at least 1 picture to get started. You can upload a total of 6 pictures, including up to 2 short videos of yourself.
//                 </Text>
//             </View>

//             {/* Image Upload and Grid Display */}
//             <View className="w-[90%] mx-auto p-4">
//                 <View className="flex flex-row flex-wrap justify-center">
//                     {selectedImages.map((image, index) => (
//                         <View key={index} className="w-[45%] h-[150px] m-1">
//                             <Image
//                                 source={{ uri: image.uri }}
//                                 style={{ width: '100%', height: '100%', borderRadius: 15 }}
//                                 resizeMode="cover"
//                             />
//                         </View>
//                     ))}

//                     {/* Button to open Image Picker */}
//                     {selectedImages.length < 6 && (
//                         <TouchableOpacity
//                             className="w-[45%] h-[150px] m-1 bg-gray-200 flex items-center justify-center border-[2px] border-gray-500"
//                             style={{ borderRadius: 15, borderStyle: 'dotted' }}
//                             onPress={handleImagePicker}>
//                             <Text className="text-center text-[40px] text-gray-600">+</Text>
//                         </TouchableOpacity>
//                     )}
//                 </View>
//             </View>

//             {/* Next Button */}
//             <View className="w-[90%] mx-auto p-4">
//                 <AuthButton btnLabel="Next" navTo="" navigation={navigation} />
//             </View>
//         </View>
//     );
// }



// import React, { useState } from 'react';
// import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
// import { launchImageLibrary } from 'react-native-image-picker';
// import AuthButton from '../../../components/AuthButton';

// export default function YourBestShots({ navigation }: any) {
//     const [selectedImages, setSelectedImages] = useState<any[]>([]);

//     const handleImagePicker = () => {
//         launchImageLibrary(
//             { mediaType: 'mixed', selectionLimit: 6 }, // Allows both images and videos
//             (response) => {
//                 if (response.didCancel) {
//                     Alert.alert('Cancelled', 'Image selection was cancelled');
//                 } else if (response.errorCode) {
//                     Alert.alert('Error', response.errorMessage || 'Unknown error occurred');
//                 } else if (response.assets) {
//                     const newAssets = response.assets.map(asset => ({
//                         uri: asset.uri,
//                         type: asset.type,
//                         fileName: asset.fileName,
//                     }));

//                     // Separate images and videos
//                     const images = newAssets.filter(asset => asset.type.startsWith('image/'));
//                     const videos = newAssets.filter(asset => asset.type.startsWith('video/'));

//                     // Ensure limits are respected
//                     const totalImages = Math.min(6 - selectedImages.length, images.length);
//                     const totalVideos = Math.min(2 - selectedImages.filter(asset => asset.type.startsWith('video/')).length, videos.length);

//                     const updatedImages = [...selectedImages, ...images.slice(0, totalImages), ...videos.slice(0, totalVideos)].slice(0, 6);
//                     setSelectedImages(updatedImages);
//                 }
//             }
//         );
//     };

//     return (
//         <View className="h-full flex-1 py-[50px]">
//             <View className="mt-[50px]">
//                 <Text
//                     style={{ fontFamily: 'Satoshi' }}
//                     className="text-[40px] font-bold text-center text-gray-800">
//                     Show Us Your Best Shots!
//                 </Text>
//                 <Text className="text-center text-defaultText mx-auto p-2 w-[90%]">
//                     Upload at least 1 picture to get started. You can upload a total of 6 pictures, including up to 2 short videos of yourself.
//                 </Text>
//             </View>

//             {/* Image Upload and Grid Display */}
//             <View className="w-[90%] mx-auto p-4">
//                 <View className="flex flex-row flex-wrap justify-center">
//                     {Array.from({ length: 6 }).map((_, index) => {
//                         const image = selectedImages[index];
//                         return (
//                             <View key={index} className="w-[45%] h-[150px] m-1">
//                                 {image ? (
//                                     <Image
//                                         source={{ uri: image.uri }}
//                                         style={{ width: '100%', height: '100%', borderRadius: 15 }}
//                                         resizeMode="cover"
//                                     />
//                                 ) : (
//                                     <TouchableOpacity
//                                         className="w-full h-full bg-gray-200 flex items-center justify-center border-[2px] border-gray-500"
//                                         style={{ borderRadius: 15, borderStyle: 'dotted' }}
//                                         onPress={handleImagePicker}
//                                     >
//                                         <Text className="text-center text-[40px] text-gray-600">+</Text>
//                                     </TouchableOpacity>
//                                 )}
//                             </View>
//                         );
//                     })}
//                 </View>
//             </View>

//             {/* Next Button */}
//             <View className="w-[90%] mx-auto p-4">
//                 <AuthButton btnLabel="Next" navTo="" navigation={navigation} />
//             </View>
//         </View>
//     );
// }




import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import AuthButton from '../../../components/AuthButton';
import { ScrollView } from 'react-native-gesture-handler';

export default function YourBestShots({ navigation }: any) {
    const [selectedImages, setSelectedImages] = useState<any[]>([]);

    const handleImagePicker = () => {
        launchImageLibrary(
            { mediaType: 'mixed', selectionLimit: 6 },
            (response: any) => {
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

                    const images = newAssets.filter((asset: any) => asset.type.startsWith('image/'));
                    const videos = newAssets.filter((asset: any) => asset.type.startsWith('video/'));

                    const totalImages = Math.min(6 - selectedImages.length, images.length);
                    const totalVideos = Math.min(2 - selectedImages.filter(asset => asset.type.startsWith('video/')).length, videos.length);

                    const updatedImages = [...selectedImages, ...images.slice(0, totalImages), ...videos.slice(0, totalVideos)].slice(0, 6);
                    setSelectedImages(updatedImages);
                }
            }
        );
    };

    const handleDelete = (index: number) => {
        const updatedImages = selectedImages.filter((_, i) => i !== index);
        setSelectedImages(updatedImages);
    };

    return (
        <ScrollView className="h-full flex-1 py-[50px]">
            <View className="mt-[50px]">
                <Text
                    style={{ fontFamily: 'Satoshi' }}
                    className="text-[40px] font-bold text-center text-gray-800">
                    Show Us Your Best Shots!
                </Text>
                <Text className="text-center text-defaultText mx-auto p-2 w-[90%]">
                    Upload at least 1 picture to get started. You can upload a total of 6 pictures, including up to 2 short videos of yourself.
                </Text>
            </View>

            <View className="w-[90%] mx-auto p-4">
                <View className="flex flex-row flex-wrap justify-center">
                    {Array.from({ length: 6 }).map((_, index) => {
                        const image = selectedImages[index];
                        return (
                            <View key={index} className="w-[45%] h-[150px] m-1 relative">
                                {image ? (
                                    <>
                                        <Image
                                            source={{ uri: image.uri }}
                                            style={{ width: '100%', height: '100%', borderRadius: 15 }}
                                            resizeMode="cover"
                                        />
                                        <TouchableOpacity
                                            className="w-8 h-8 absolute top-1 right-1 bg-red-500 rounded-full flex items-center justify-center"
                                            onPress={() => handleDelete(index)}
                                        >
                                            <Text className="text-white text-[25px]">×</Text>
                                        </TouchableOpacity>
                                    </>
                                ) : (
                                    <View className="border-dashed border-[2px] border-gray-500">
                                        <TouchableOpacity
                                            className="w-full h-full bg-inputBg2 flex items-center justify-center "
                                            style={{ borderRadius: 15, borderStyle: 'dashed' }}
                                            onPress={handleImagePicker}
                                        >
                                            <Text className="text-center text-[30px] bg-white leading-tight w-11 rounded-full h-11 flex items-center justify-center text-gray-600">+</Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            </View>
                        );
                    })}
                </View>
            </View>

            <View className="w-[90%] mx-auto p-4">
                <AuthButton btnLabel="Next" navTo="PromptAndAnswers" navigation={navigation} />
            </View>
        </ScrollView>
    );
}
