import { initializeApp } from "firebase/app";
import { GoogleAuthProvider, getAuth, OAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";
import { getStorage } from "firebase/storage";
import { getApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "REMOVED",
  authDomain: "crewmate-prod.firebaseapp.com",
  projectId: "crewmate-prod",
  storageBucket: "crewmate-prod.appspot.com",
  messagingSenderId: "620471520395",
  appId: "1:620471520395:web:78be950484ba8a2bdb588e",
  measurementId: "G-VCXZ7WWYWD",
  serviceAccountId:
    "REMOVED",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth();
const functions = getFunctions(app);
const storage = getStorage(app, "gs://crewmate-job-data");
// const provider = new GoogleAuthProvider()
const provider = new OAuthProvider("oidc.linkedin");
provider.credential({
  idToken:
    "REMOVED",
});
provider.addScope("r_liteprofile");
provider.addScope("r_emailaddress");
provider.addScope("w_member_social");

export { auth, provider, functions, storage };
export default db;
