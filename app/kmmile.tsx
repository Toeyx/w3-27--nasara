import { useRouter } from "expo-router";
import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useState } from "react";
export default function Square() {
const router = useRouter()
const [Kilometer, setKilometer] = useState(0)
const [mile, setMile] = useState(0)

function calSquare(){
let result = Kilometer / 1.609
setMile(result)
}
return (
<View style={styles.container}>
<Text style={styles.mainTitle}> คำนวณพื้นที่สี่เหลี่ยม</Text>

<Text>กว้าง{Kilometer} กิโลเมตร {mile} ไมค์</Text>

<TextInput
style= {styles.textInput}
placeholder="กรอกความกว้าง"
value={Kilometer.toString()}
onChangeText={(w)=> setKilometer(Number(w))}
/>
<Button title ="คํานวณ" onPress={() => calSquare()}/>
</View>
)
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: "cyan",
justifyContent: "center",
alignItems: "center"
},
mainTitle: {
fontSize: 20,
fontWeight: "700"
},
textInput: {
borderWidth: 1,
width: "80%",
borderColor: "red"
}
})