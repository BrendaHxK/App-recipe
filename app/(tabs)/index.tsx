import List from '@/components/List';
import PostTextInfo from '@/components/PostTextInfo';
import Section from '@/components/Section';
import React, { useRef } from 'react';
import { Animated, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/Button';
import { masa, preparacion, relleno, salsa } from '../../components/Constantes';
import H2 from '../../components/H2';
import Img from '../../components/Imagen';
import Subtitle from '../../components/Subtitle';
import Title from '../../components/Title';
import UserPic from '../../components/UserPic';

export default function App() {
  const scrollY = useRef(new Animated.Value(0)).current;

  // Altura de la imagen que cambia con el scroll
  const imageHeight = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [350, 250], // De 350px a 250px
    extrapolate: 'clamp',
  });

  // Posición del UserPic relativa al final de la imagen
  const userPicTop = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [310, 210], // Se ajusta según la nueva altura de la imagen (350-40 a 250-40)
    extrapolate: 'clamp',
  });

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      <SafeAreaView style={styles.safeArea}>
        {/* Imagen principal con altura animada */}
        <Animated.View
          style={{
            height: imageHeight,
            width: '100%',
            overflow: 'hidden',
          }}
        >
          <Img uri="https://media.airedesantafe.com.ar/p/978d63e662b6fbe2e8ac6e81bd6a5dca/adjuntos/268/imagenes/003/788/0003788030/1200x0/smart/sorrentinos-jamon-y-quesojpg.jpg" />
        </Animated.View>

        {/* UserPic con posición animada */}
        <Animated.View
          style={{
            position: 'absolute',
            top: userPicTop,
            left: 6,
            zIndex: 10,
          }}
        >
          <UserPic src="https://st.depositphotos.com/1787196/1330/i/450/depositphotos_13303160-stock-illustration-funny-chef-and-empty-board.jpg" />
        </Animated.View>

        <PostTextInfo top={4} left={110}>
          CheffJuan_10
        </PostTextInfo>

        <Animated.ScrollView
          contentContainerStyle={styles.scrollContent}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: false } // false porque estamos animando height y top
          )}
          scrollEventThrottle={16}
        >
          <Section style={{}}>
            <Title>Sorrentinos de jamón y queso</Title>
            <Subtitle>
              Una deliciosa receta de sorrentinos rellenos de jamón y queso.
            </Subtitle>
          </Section>

          <Section
            style={{
              backgroundColor: '#d4dee9da',
              marginTop: 20,
              borderRadius: 20,
            }}
          >
            <H2>Ingredientes para la masa:</H2>
            <List items={masa} />

            <H2>Ingredientes para el relleno:</H2>
            <List items={relleno} />

            <H2>Ingredientes para la salsa:</H2>
            <List items={salsa} />
          </Section>

          <Section>
            <H2>Preparación:</H2>
            <List items={preparacion} />
          </Section>

          <Button onPress={() => {}}>Like</Button>
        </Animated.ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollContent: {
    padding: 20,
  },
});
