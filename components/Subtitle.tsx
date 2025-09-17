import React from 'react';
import { StyleSheet, Text } from 'react-native';
interface SubtitleProps {
  children: React.ReactNode;
}

const Subtitle = ({ children }: SubtitleProps) => {
  return <Text style={styles.subtitle}>{children}</Text>;
};

const styles = StyleSheet.create({
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'grey',
    marginTop: 15,
  },
});

export default Subtitle;
