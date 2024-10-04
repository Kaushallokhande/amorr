import React from 'react'
import {View ,Text,Image} from 'react-native';
export default function PhotoGallery({Photos,PromptsAndAns}) {
  return (
    <View>
        PromptsAndAns.length()<Photos.length()?{
        Photos.map((photo,index)=>(
            <View>{photo.src&&<Image source={photo.src}/>}
            { }
            </View>
        ));
       }:
       PromptsAndAns.map((prompts,index)=>(
        <View>{src }</View>
       ))
    </View>
  )
}
