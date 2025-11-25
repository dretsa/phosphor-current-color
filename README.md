For: https://github.com/duongdev/phosphor-react-native/issues/83

# To reproduce

1. npm install
2. Run Expo app (npm run ios -d). Not tested on Android
3. Check: `app/(tabs)/index.tsx`
4. See how `{color: 'red'}` is not accepted because the `styles` type is `ViewStyle`.
5. It also works if color is changed dynamically (e.g. use button)