"use client";

import { ReactNode } from "react";

import { Pressable } from "react-native";

interface ButtonProps {
  children: ReactNode;
  className?: string;
}

export const Button = ({ children }: ButtonProps) => {
  return (
    <Pressable onPress={() => alert(`Hello from your app!`)}>
      {children}
    </Pressable>
  );
};
