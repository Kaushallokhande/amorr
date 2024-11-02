import AsyncStorage from '@react-native-async-storage/async-storage';

export async function getCurUser() {
<<<<<<< HEAD
  try {
    const curUser = await AsyncStorage.getItem('userData');
    console.log(curUser);
    return JSON.parse(curUser);
  } catch (err) {
    console.log(err);
  }
}
=======
    try{
        const curUser = await AsyncStorage.getItem('userData');
        // console.log(JSON.parse(curUser));
        return curUser;
    }
    catch(err){
        console.log(err);
    }
}
>>>>>>> ef63ae3d3f72cc28f6ec4f15d3b9d513a11652a8
