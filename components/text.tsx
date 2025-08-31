import { Text as NativeText, TextProps } from "react-native";


export function H1({ children, style }: TextProps) {
  return (
    <NativeText style={[{ fontSize: 24, fontWeight: "bold" }, style]}>
      {children}
    </NativeText>
  );
}

export function H2({ children, style }: TextProps) {
  return (
    <NativeText style={[{ fontSize: 20, fontWeight: "bold" }, style]}>
      {children}
    </NativeText>
  );
}

export function H3({ children, style }: TextProps) {
  return (
    <NativeText style={[{ fontSize: 18, fontWeight: "bold" }, style]}>
      {children}
    </NativeText>
  );
}

export function P({ children, style }: TextProps) {
  return (
    <NativeText style={[{ fontSize: 16, fontWeight: "normal" }, style]}>
      {children}
    </NativeText>
  );
}
