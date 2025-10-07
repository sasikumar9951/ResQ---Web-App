import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";

const db = getFirestore();
const auth = getAuth();

const sendAlert = async (user) => {
  if (!user) {
    console.error("User not logged in!");
    return;
  }

  try {
    // Get user details from Firestore
    const userDoc = await getDoc(doc(db, "users", user.uid));

    if (!userDoc.exists()) {
      console.error("User data not found!");
      return;
    }

    const userData = userDoc.data();

    // Get current timestamp
    const timestamp = new Date().toISOString();

    // Get user's location
    navigator.geolocation.getCurrentPosition(async (position) => {
      const location = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };

      // Store alert in Firestore
      await setDoc(doc(collection(db, "alerts")), {
        uid: user.uid,
        fullName: userData.fullName,
        email: userData.email,
        mobile: userData.mobile,
        timestamp,
        location,
      });

      console.log("🚨 Alert sent successfully!");
    });
  } catch (error) {
    console.error("Error sending alert:", error);
  }
};

export default sendAlert;
