# Two Brothers Cafe Firebase Setup

Use Firebase Spark plan. It is free for this type of starter store setup.

## 1. Create Firebase Project

1. Go to https://console.firebase.google.com
2. Click **Add project**
3. Create a project for **Two Brothers Cafe**
4. Keep Google Analytics off if you want the simplest setup

## 2. Add Web App

1. Open **Project settings**
2. In **Your apps**, click the web icon
3. Register the app
4. Copy the Firebase config
5. Paste it into `firebase-config.js`

## 3. Enable Firestore

1. Open **Build > Firestore Database**
2. Click **Create database**
3. Choose production mode
4. Pick the nearest region
5. Open **Rules**
6. Paste the contents of `firebase-rules.txt`
7. Publish

## 4. Enable Staff Login

1. Open **Build > Authentication**
2. Click **Get started**
3. Enable **Email/Password**
4. Go to **Users**
5. Add a staff user email and password

Use that email/password in the Staff Login screen.

## 5. Store Use

- Customer page creates live orders in Firestore.
- Staff login reads live orders in real time.
- Status updates save to Firestore.
- `Served & Completed` moves the order into daily order history.
- Daily history is visible only after staff login.
