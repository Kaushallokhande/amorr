import AsyncStorage from "@react-native-async-storage/async-storage";

export async function getCurUser() {
    try{
        const curUser = await AsyncStorage.getItem('userData');
        console.log(curUser);
        return JSON.parse(curUser);
    }
    catch(err){
        console.log(err);
    }
}