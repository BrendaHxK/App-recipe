import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

interface SectionProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

const Section = ({ children, style }: SectionProps) => {
  return <View style={[styles.section, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  section: {},
});

export default Section;
