// UserPic.tsx - Version actualizada
import React from 'react';
import { Image, StyleSheet } from 'react-native';

interface UserPicProps {
  src?: string;
}

const UserPic = ({ src }: UserPicProps) => {
  return <Image source={{ uri: src }} style={styles.UserImg} />;
};

const styles = StyleSheet.create({
  UserImg: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#13a9c7ff',
  },
});

export default UserPic;
