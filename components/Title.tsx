import React from 'react';
import { StyleSheet, Text } from 'react-native';
interface TitleProps {
  children: React.ReactNode;
}

const Title = ({ children }: TitleProps) => {
  return <Text style={styles.title}>{children}</Text>;
};

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    textAlign: 'left',
    marginTop: 50,
  },
});

export default Title;
