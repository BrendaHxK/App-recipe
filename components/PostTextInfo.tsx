import React from 'react';
import { StyleSheet, Text } from 'react-native';

interface PostTextInfoProps {
  children: React.ReactNode;
  top?: number;
  left?: number;
}

const PostTextInfo = ({ children, top, left }: PostTextInfoProps) => {
  return (
    <Text style={[styles.text, { marginTop: top, marginLeft: left }]}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#13a9c7ff',
    position: 'relative',
  },
});

export default PostTextInfo;
