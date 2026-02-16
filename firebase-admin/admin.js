const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

// 👇 PUT THE USER UID HERE
const uid = "PASTE_USER_UID_HERE";

admin.auth().setCustomUserClaims(uid, { admin: true })
  .then(() => {
    console.log("✅ Admin role assigned successfully");
    process.exit();
  })
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });