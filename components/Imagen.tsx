import React from 'react';
import { Image, ImageResizeMode, StyleSheet } from 'react-native';

interface ImgProps {
  uri: string;
  style?: object;
  resizeMode?: ImageResizeMode; // le das flexibilidad
}

const Img = ({ uri, style, resizeMode = 'cover' }: ImgProps) => {
  return (
    <Image
      style={[styles.imagen, style]}
      source={{ uri }}
      resizeMode={resizeMode}
    />
  );
};

const styles = StyleSheet.create({
  imagen: {
    width: '100%',
    height: 350,
    zIndex: 1,
  },
});

export default Img;
