import { Text, View, StyleSheet, ImageBackground } from 'react-native'

import rubberImg from "@/assets/images/smart-rubber.jpg"

const app = () => {
    return (
      <View style={styles.container}>
        <ImageBackground
          source={rubberImg}
          resizeMode="cover"
          style={styles.image}
        >
        <Text style={styles.text}> SmartRubberHub </Text>
        </ImageBackground>
      </View>
    )
  }

export default app

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
    },
    image: {
        width: '100px',
        height: '100px',
        flex: 1,
        resizeMode: 'cover',
        justifyContent: 'center',
    },
    text: {
        color: 'white',
        fontSize: 42,
        fontWeight: 'bold',
        textAlign: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    }
})