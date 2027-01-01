# mobile

Mobile app – React Native + Expo + TypeScript. UI in English.

## Create the project (first time, run from the repo root)

```bash
npx create-expo-app@latest mobile --template blank-typescript
# if it refuses because the folder is not empty, move this README out, create the app, then move it back
cd mobile
npx expo install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack react-native-screens react-native-safe-area-context
npx expo start
```

Install **Expo Go** on your phone and scan the QR code to run the app.

## Screens

| Screen | Priority |
|---|---|
| Home | core |
| Case Review | core |
| Login | |
| Cases | |
| Replay | |
| Profile | |

Data: copy / import `../data/transactions.json` (use `transactions.sample.json` until the full file is ready).
