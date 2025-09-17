import React from 'react';
import { StyleSheet, Text } from 'react-native';
interface H2Props {
  children: React.ReactNode;
}

const H2 = ({ children }: H2Props) => {
  return <Text style={styles.H2}>{children}</Text>;
};

const styles = StyleSheet.create({
  H2: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    paddingTop: 30,
    paddingBottom: 20,
    marginLeft: 10,
  },
});

export default H2;
