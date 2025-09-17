import React, { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
interface ButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
}

const Button = ({ children, onPress }: ButtonProps) => {
  const [hover, setHover] = useState(false);

  return (
    <Pressable
      onHoverIn={() => setHover(true)}
      onHoverOut={() => setHover(false)}
      style={[
        styles.button,
        hover && { backgroundColor: '#064588ff' }, // color en hover
      ]}
    >
      <Text style={styles.text}>{children}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 999,
    alignItems: 'center',
    marginVertical: 20,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Button;
