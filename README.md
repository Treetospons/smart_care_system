# Smart Care System

![React Native](https://img.shields.io/badge/React%20Native-0.85.3-61DAFB?logo=react)
![React](https://img.shields.io/badge/React-19.2.3-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6.x-3178C6?logo=typescript)
![Node](https://img.shields.io/badge/Node-%3E%3D22.11.0-339933?logo=node.js)
![Version](https://img.shields.io/badge/version-1.0.1-blue)

แอปพลิเคชันมือถือ (iOS / Android) สำหรับระบบดูแล/บริการ พัฒนาด้วย React Native + TypeScript
รองรับการทำงานแบบหลายสภาพแวดล้อม (develop / staging / production) ในโค้ดเบสเดียว
โดยแยก App ID และชื่อแอปต่อ environment ผ่าน build flavor (Android) และ scheme (iOS)

ฟังก์ชันหลักในแอป (อ้างอิงจากโครงสร้าง `src/modules`):

- **Splash** — หน้าจอเริ่มต้นและตรวจสอบสถานะก่อนเข้าแอป (native splash ผ่าน `react-native-bootsplash`)
- **Auth** — เข้าสู่ระบบ (login)
- **Main** — หน้าหลักหลังเข้าสู่ระบบ
- **Request** — สร้างคำขอ (add request) และดูรายละเอียดคำขอ (request detail)

---

## สารบัญ

- [Tech Stack](#tech-stack)
- [ความต้องการของระบบ](#ความต้องการของระบบ)
- [การติดตั้ง](#การติดตั้ง)
- [Environment Variables](#environment-variables)
- [การรันแอป](#การรันแอป)
- [การ Build / Release](#การ-build--release)
- [โครงสร้างโปรเจค](#โครงสร้างโปรเจค)
- [การทดสอบ](#การทดสอบ)
- [คำสั่งที่มีให้ใช้ทั้งหมด](#คำสั่งที่มีให้ใช้ทั้งหมด)
- [Troubleshooting](#troubleshooting)

---

## Tech Stack

| หมวด | ไลบรารี | เวอร์ชัน |
|------|---------|----------|
| Framework | react-native | 0.85.3 |
| UI Runtime | react | 19.2.3 |
| ภาษา | typescript | ^6.0.3 |
| Navigation | @react-navigation/native | ^7.2.4 |
| | @react-navigation/native-stack | ^7.15.1 |
| | @react-navigation/bottom-tabs | ^7.16.1 |
| Navigation (native deps) | react-native-screens | ^4.25.2 |
| | react-native-safe-area-context | ^5.8.0 |
| | react-native-gesture-handler | ^2.31.2 |
| State Management | @reduxjs/toolkit | ^2.12.0 |
| | react-redux | ^9.3.0 |
| | redux-persist | ^6.0.0 |
| Local Storage | react-native-mmkv | ^4.3.1 |
| Form & Validation | react-hook-form | ^7.76.1 |
| | @hookform/resolvers | ^5.4.0 |
| | zod | ^4.4.3 |
| Config / Env | react-native-config | ^1.6.1 |
| Splash Screen | react-native-bootsplash | ^7.3.1 |
| Animation | react-native-reanimated | ^4.3.1 |
| | react-native-worklets | ^0.8.3 |
| SVG | react-native-svg | ^15.15.5 |
| | react-native-svg-transformer | ^1.5.3 (dev) |
| Responsive | react-native-size-matters | ^0.4.2 |
| Native modules | react-native-nitro-modules | ^0.35.7 |
| Toast / Notify | sonner-native | ^0.25.1 |
| Date | dayjs | ^1.11.20 |

> สถาปัตยกรรมในแต่ละ feature ใช้รูปแบบ **MVVM** — แยกเป็น `models/` (schema/validation),
> `view-models/` (logic/hook), และ `views/` (UI) ดูได้ใน `src/modules/*`

---

## ความต้องการของระบบ

- **Node.js** `>= 22.11.0` (กำหนดไว้ใน `package.json` → `engines`)
- **Yarn** (โปรเจคใช้ `yarn.lock` เป็น lockfile หลัก)
- **Watchman** (แนะนำสำหรับ macOS)
- **Ruby + Bundler + CocoaPods** สำหรับ iOS (โปรเจคมี `Gemfile` กำหนด pod ผ่าน bundler)
- **Xcode** + iOS SDK สำหรับ build iOS
- **Android Studio** / Android SDK + JDK สำหรับ build Android

---

## การติดตั้ง

```bash
# 1. clone โปรเจค
git clone <repository-url>
cd smart_care_system

# 2. ติดตั้ง dependencies ของ JS
yarn install

# 3. (เฉพาะ iOS) ติดตั้ง CocoaPods ผ่าน bundler
bundle install
cd ios && bundle exec pod install && cd ..
```

> โปรเจคใช้ font asset จาก `src/assets/fonts/` ซึ่งถูกลิงก์ผ่าน `react-native.config.js`
> โดยทั่วไป assets จะถูกลิงก์อัตโนมัติตอน build แต่หาก font ไม่ขึ้น ให้รัน
> `npx react-native-asset` เพื่อลิงก์ asset ใหม่

---

## Environment Variables

โปรเจคจัดการ env ด้วย [`react-native-config`](https://github.com/lugg/react-native-config)
โดยมีไฟล์แยกตามสภาพแวดล้อม:

| ไฟล์ | ใช้ตอน | App ID (suffix) | ชื่อแอป |
|------|--------|-----------------|---------|
| `.env.develop` | dev (รันบนเครื่องนักพัฒนา) | `com.smart_care_system.dev` | smart care system(dev) |
| `.env.staging` | staging / ทดสอบ | `com.smart_care_system.stg` | smart care system(stg) |
| `.env.production` | production / release | `com.smart_care_system` | smart care system |
| `.env` | ไฟล์ active ปัจจุบัน (ถูกเขียนทับโดยสคริปต์) | — | — |

ตัวแปรที่ใช้:

| ตัวแปร | คำอธิบาย |
|--------|----------|
| `APP_NAME` | ชื่อแอปที่แสดงบนเครื่อง (map เป็น `app_name` ใน Android resValue) |
| `APPLICATION_ID` | Application ID / Bundle ID หลัก |
| `VERSION_CODE` | เลข build (เติมอัตโนมัติจาก `package.json`) |
| `VERSION_NAME` | เวอร์ชันที่แสดง (เติมอัตโนมัติจาก `package.json`) |
| `ENCRYPTION_KEY` | คีย์เข้ารหัส ใช้ใน `src/config` (เช่นเข้ารหัส storage) |

### การ sync version อัตโนมัติ

ทุกคำสั่ง run/build จะเรียก `scripts/prepeare-env.sh` ก่อนเสมอ สคริปต์นี้จะ:

1. อ่าน `version` และ `versionCode` จาก `package.json`
2. เขียนค่าลงในไฟล์ `.env.*` ที่เลือก (ฟิลด์ `VERSION_NAME` และ `VERSION_CODE`)

> **หมายเหตุ:** การปรับเวอร์ชัน ให้แก้ที่ `version` และ `versionCode` ใน `package.json`
> เป็นแหล่งความจริงเดียว (single source of truth) — สคริปต์จะ sync ให้เอง

> ⚠️ ค่า `ENCRYPTION_KEY` ในไฟล์ `.env.*` ปัจจุบันเป็นค่า placeholder
> (`my-secret-password`) ควรเปลี่ยนเป็นคีย์จริงและไม่ commit ลง git สำหรับ production

---

## การรันแอป

> ทุกคำสั่งจะรัน `prepeare-env.sh` เพื่อ sync version ก่อน แล้วค่อย launch แอป

### Android

```bash
yarn android        # develop  (flavor: devDebug,  appId .dev)
yarn android:stg    # staging  (flavor: stgDebug,  appId .stg)
yarn android:prd    # production (flavor: prdDebug)
```

### iOS

```bash
yarn ios            # develop  (scheme: smart_care_system(dev))
yarn ios:stg        # staging  (scheme: smart_care_system(stg))
yarn ios:prd        # production (scheme: smart_care_system)
```

### Metro bundler

```bash
yarn start          # เริ่ม Metro พร้อม --reset-cache
```

---

## การ Build / Release

### Android (สร้าง release build)

```bash
yarn build:android      # develop    (devRelease)
yarn build:android-stg  # staging    (stgRelease)
yarn build:android-prd  # production (prdRelease)
```

### iOS (สร้าง JS bundle)

```bash
yarn bundle:ios   # สร้าง main.jsbundle ลงในโฟลเดอร์ ios/
```

> สำหรับ iOS การ archive/release เต็มรูปแบบทำผ่าน Xcode โดยเลือก scheme ให้ตรงกับ
> environment ที่ต้องการ (dev / stg / production)

---

## โครงสร้างโปรเจค

```
smart_care_system/
├── index.js                  # entry point — ลงทะเบียน App component
├── app.json                  # ชื่อแอปสำหรับ AppRegistry
├── babel.config.js           # ตั้ง alias "~" → ./src และ module-resolver
├── metro.config.js           # ตั้งค่า svg transformer
├── react-native.config.js    # ลิงก์ font assets
├── scripts/
│   ├── prepeare-env.sh       # sync version จาก package.json → .env
│   └── run-metro.sh          # ช่วยรัน metro
├── src/
│   ├── App.tsx               # root component (Redux Provider + PersistGate + Navigation)
│   ├── config/               # อ่านค่า ENV จาก react-native-config
│   ├── navigations/          # โครงสร้าง navigation
│   │   ├── RootNavigator.tsx
│   │   ├── MainNavigator.tsx
│   │   └── stacks/           # Auth / Splash / Main / Request stack
│   ├── modules/              # feature แยกตาม domain (MVVM)
│   │   ├── splash/           # views + view-models
│   │   ├── auth/             # models + view-models + views (login)
│   │   ├── main/             # models + view-models + views (หน้าหลัก)
│   │   └── request/          # add request + request detail
│   ├── stores/               # Redux store + redux-persist
│   │   └── reducers/         # auth slice, request slice
│   ├── components/
│   │   ├── ui/               # primitive UI (Button, Card, TextField, TextArea, Typography, Icon)
│   │   └── common/           # composite (AppBar, Search, RequestCard, EmptyState, HeaderBand, TimeAgo)
│   ├── libs/                 # wrapper/ตัวช่วยเรียกใช้ไลบรารีภายนอก
│   ├── themes/               # colors, fonts, fontsize, space, radius
│   ├── utils/                # datetime, storage (MMKV helper)
│   └── assets/               # image, fonts
├── types/                    # TypeScript declaration เสริม
├── android/                  # โปรเจค native Android (มี productFlavors: dev/stg/prd)
└── ios/                      # โปรเจค native iOS (มี scheme แยกตาม env)
```

**path alias:** import ภายใน `src` ใช้ `~` ได้ (เช่น `import { theme } from '~/themes'`)
ตั้งค่าไว้ทั้งใน `babel.config.js` และ `tsconfig.json`

---

## การทดสอบ

ใช้ Jest (preset ของ React Native):

```bash
yarn test          # รัน unit test ทั้งหมด
yarn lint          # ตรวจ ESLint
yarn lint:fix      # ตรวจ + แก้ ESLint อัตโนมัติ
yarn format        # จัดรูปแบบโค้ดด้วย Prettier
yarn format:check  # ตรวจรูปแบบโค้ด (ไม่แก้ไฟล์)
```

ไฟล์เทสต์อยู่ใน `__tests__/`

---

## คำสั่งที่มีให้ใช้ทั้งหมด

| คำสั่ง | คำอธิบาย |
|--------|----------|
| `yarn start` | เริ่ม Metro bundler (reset cache) |
| `yarn android` / `:stg` / `:prd` | รันแอป Android ตาม environment |
| `yarn ios` / `:stg` / `:prd` | รันแอป iOS ตาม environment |
| `yarn build:android` / `-stg` / `-prd` | build Android release ตาม environment |
| `yarn bundle:ios` | สร้าง JS bundle สำหรับ iOS |
| `yarn lint` | ตรวจโค้ดด้วย ESLint |
| `yarn lint:fix` | ตรวจ + แก้ปัญหา ESLint อัตโนมัติ |
| `yarn format` | จัดรูปแบบโค้ดด้วย Prettier |
| `yarn format:check` | ตรวจรูปแบบโค้ดด้วย Prettier (ไม่แก้ไฟล์) |
| `yarn test` | รันเทสต์ด้วย Jest |
| `yarn clean-android` | ล้าง build Android (gradle clean) |
| `yarn clean-ios` | ล้าง Pods แล้ว `pod install` ใหม่ |
| `yarn clean` | ล้างทั้งหมด: ลบ node_modules + reinstall + clean ทั้งสอง platform |

---

## Troubleshooting

**Metro ค้าง / โหลดโค้ดเก่า**
```bash
yarn start   # มี --reset-cache อยู่แล้ว
```

**iOS build ล้มเหลวหลังเพิ่ม/อัปเดต dependency**
```bash
yarn clean-ios   # ลบ Pods + Podfile.lock แล้ว pod install ใหม่
```

**Android build ค้าง / error cmake/cxx**
```bash
yarn clean-android   # ลบ .cxx + gradlew clean + หยุด daemon
```

**ค่า env ไม่อัปเดต / version ไม่ตรง**
ตรวจว่ารันผ่าน `yarn android`/`yarn ios` (ที่เรียก `prepeare-env.sh`)
ไม่ใช่ `react-native run-*` ตรง ๆ และแก้เวอร์ชันที่ `package.json` เท่านั้น

**Font ไม่แสดงผล**
```bash
npx react-native-asset   # ลิงก์ assets ใน src/assets/fonts/ ใหม่
```

**พังหนัก reset ทั้งหมด**
```bash
yarn clean   # ลบ node_modules, yarn.lock แล้วติดตั้งใหม่ + clean ทั้งสอง platform
```
