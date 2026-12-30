const {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} = require("@firebase/rules-unit-testing");
const { test, before, after, beforeEach } = require("node:test");
const fs = require("node:fs");

let testEnv;
const PROJECT_ID = process.env.GCP_PROJECT || "demo-no-project";
const ALICE_UID = "alice_uk_123";
const BOB_UID = "bob_uk_456";

const [emulatorHost, emulatorPortStr] = (
  process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8085"
).split(":");
const emulatorPort = parseInt(emulatorPortStr, 10);

before(async () => {
  const rules = fs.readFileSync("./firestore.rules", "utf8");
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      rules,
      host: emulatorHost,
      port: emulatorPort,
    },
  });
});

after(async () => {
  if (testEnv) {
    await testEnv.cleanup();
  }
});

beforeEach(async () => {
  if (testEnv) {
    await testEnv.clearFirestore();
  }
});

function validBookingPayload(uid, overrides = {}) {
  const now = new Date(Date.now() - 2000);
  return {
    userId: uid,
    tourId: "kedarnath-yatra",
    tourTitle: "Kedarnath Sacred Yatra",
    travelerName: "Aarav Rawat",
    phone: "+91 9876543210",
    travelDate: "2027-05-14",
    travelers: 2,
    tier: "DELUXE",
    estimatedGbp: 840,
    notes: "Prefer window seats in Tempo Traveller",
    status: "PENDING",
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

function validSavedTripPayload(uid, tourId = "nainital-escape", overrides = {}) {
  return {
    userId: uid,
    tourId,
    tourTitle: "Nainital & Bhimtal Lake Escape",
    region: "Kumaon Hills",
    durationLabel: "4D / 3N",
    priceGbp: 260,
    createdAt: new Date(Date.now() - 2000),
    ...overrides,
  };
}

test("Unauthenticated users cannot read or write bookings or saved trips", async () => {
  const unauthDb = testEnv.unauthenticatedContext().firestore();
  await assertFails(unauthDb.collection(`users/${ALICE_UID}/bookings`).get());
  await assertFails(
    unauthDb
      .collection(`users/${ALICE_UID}/bookings`)
      .doc("b_1")
      .set(validBookingPayload(ALICE_UID))
  );
  await assertFails(unauthDb.collection(`users/${ALICE_UID}/saved_trips`).get());
  await assertFails(
    unauthDb
      .collection(`users/${ALICE_UID}/saved_trips`)
      .doc("nainital-escape")
      .set(validSavedTripPayload(ALICE_UID))
  );
});

test("Owner can create, list, edit, cancel, and delete bookings", async () => {
  const aliceDb = testEnv.authenticatedContext(ALICE_UID).firestore();
  const col = aliceDb.collection(`users/${ALICE_UID}/bookings`);

  // Empty list query matches repository observeBookings(userId)
  await assertSucceeds(col.get());

  // Create valid pending booking (NO @DocumentId `id` field)
  await assertSucceeds(col.doc("booking_1").set(validBookingPayload(ALICE_UID)));

  // Reject creating booking with extra `id` field
  await assertFails(
    col.doc("booking_bad_id").set(validBookingPayload(ALICE_UID, { id: "booking_bad_id" }))
  );

  // Reject creating booking directly as CONFIRMED
  await assertFails(
    col.doc("booking_confirmed").set(validBookingPayload(ALICE_UID, { status: "CONFIRMED" }))
  );

  // Reject future timestamp
  await assertFails(
    col
      .doc("booking_future")
      .set(validBookingPayload(ALICE_UID, { createdAt: new Date(Date.now() + 60000) }))
  );

  // Reject missing optional notes vs valid edit update
  await assertSucceeds(
    col.doc("booking_1").update({
      travelers: 4,
      tier: "BOUTIQUE",
      estimatedGbp: 2100,
      notes: "Adding parents to the trip",
      updatedAt: new Date(Date.now() - 500),
    })
  );

  // Reject modifying immutable createdAt
  await assertFails(
    col.doc("booking_1").update({
      createdAt: new Date(Date.now() - 500),
      updatedAt: new Date(Date.now() - 500),
    })
  );

  // Reject ghost field shadow update
  await assertFails(
    col.doc("booking_1").update({
      isVerified: true,
      updatedAt: new Date(Date.now() - 500),
    })
  );

  // Cancel booking (terminal transition)
  await assertSucceeds(
    col.doc("booking_1").update({
      status: "CANCELLED",
      updatedAt: new Date(Date.now() - 200),
    })
  );

  // Reject editing after terminal CANCELLED state
  await assertFails(
    col.doc("booking_1").update({
      travelers: 5,
      updatedAt: new Date(Date.now() - 100),
    })
  );

  // Owner can delete booking
  await assertSucceeds(col.doc("booking_1").delete());
});

test("Cross-user access to bookings and saved trips is denied", async () => {
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await db
      .collection(`users/${BOB_UID}/bookings`)
      .doc("bob_b1")
      .set(validBookingPayload(BOB_UID));
    await db
      .collection(`users/${BOB_UID}/saved_trips`)
      .doc("nainital-escape")
      .set(validSavedTripPayload(BOB_UID));
  });

  const aliceDb = testEnv.authenticatedContext(ALICE_UID).firestore();
  await assertFails(aliceDb.collection(`users/${BOB_UID}/bookings`).get());
  await assertFails(aliceDb.collection(`users/${BOB_UID}/bookings`).doc("bob_b1").get());
  await assertFails(
    aliceDb
      .collection(`users/${BOB_UID}/bookings`)
      .doc("bob_b1")
      .update({ status: "CANCELLED", updatedAt: new Date(Date.now() - 500) })
  );
  await assertFails(aliceDb.collection(`users/${BOB_UID}/saved_trips`).get());
  await assertFails(
    aliceDb.collection(`users/${BOB_UID}/saved_trips`).doc("nainital-escape").delete()
  );
});

test("Owner can bookmark, list, and remove saved trips; updates are blocked", async () => {
  const aliceDb = testEnv.authenticatedContext(ALICE_UID).firestore();
  const savedCol = aliceDb.collection(`users/${ALICE_UID}/saved_trips`);

  await assertSucceeds(savedCol.get());
  await assertSucceeds(
    savedCol.doc("nainital-escape").set(validSavedTripPayload(ALICE_UID, "nainital-escape"))
  );

  // Mismatched docId vs tourId fails
  await assertFails(
    savedCol.doc("other-id").set(validSavedTripPayload(ALICE_UID, "nainital-escape"))
  );

  // Updates forbidden on immutable bookmarks
  await assertFails(savedCol.doc("nainital-escape").update({ priceGbp: 99 }));

  // Delete succeeds
  await assertSucceeds(savedCol.doc("nainital-escape").delete());
});

test("Invalid booking bounds are rejected", async () => {
  const aliceDb = testEnv.authenticatedContext(ALICE_UID).firestore();
  const col = aliceDb.collection(`users/${ALICE_UID}/bookings`);

  await assertFails(
    col.doc("bad_travelers").set(validBookingPayload(ALICE_UID, { travelers: 0 }))
  );
  await assertFails(
    col.doc("bad_tier").set(validBookingPayload(ALICE_UID, { tier: "LUXURY" }))
  );
  await assertFails(
    col.doc("bad_price").set(validBookingPayload(ALICE_UID, { estimatedGbp: 10 }))
  );
  await assertFails(
    col
      .doc("bad_notes")
      .set(validBookingPayload(ALICE_UID, { notes: "a".repeat(501) }))
  );
});
