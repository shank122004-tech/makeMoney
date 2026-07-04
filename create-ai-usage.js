const admin = require('firebase-admin');

const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function createAIUsageCollection() {
  try {
    const usersSnapshot = await db.collection('users').get();
    
    console.log(`Found ${usersSnapshot.docs.length} users. Creating aiUsage records...`);
    
    for (const userDoc of usersSnapshot.docs) {
      await db.collection('aiUsage').doc(userDoc.id).set({
        userId: userDoc.id,
        deepseekApiUsed: 0,
        deepseekTokensUsed: 0,
        apiCallsCount: 0,
        coinsUsed: 0,
        lastUpdated: admin.firestore.FieldValue.serverTimestamp(),
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      });
      console.log(`✓ Created aiUsage for user: ${userDoc.id}`);
    }
    
    console.log('✓ aiUsage collection created successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

createAIUsageCollection();