/*
 * ============================================================================
 * MEMBER 02 – ENTITY 02: MEMBER PROFILE, MEMBERSHIP PLAN & SETTINGS MODELS
 * File: server/src/models/MemberProfile.model.js
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to server/people.js and server/memberships.js in the final GymFlow
 *    reference folder.
 * 2. Define Mongoose schema for MemberProfile:
 *    - User account reference, full name, unique email, phone, status enum
 *      ('Active', 'Inactive'), assignedTrainer reference, joined date, timestamps.
 *    - Membership subscription snapshot fields (planId reference, startDate,
 *      endDate computed by adding plan months with month-end clamping, copied
 *      price and months so plan edits never alter existing member purchases,
 *      paid boolean, assignedAt timestamp).
 * 3. Define MembershipPlan schema: name (max 60), price (integer 0–10,000,000),
 *    months enum ([1, 3, 6, 12]), benefits (max 500), status ('Active', 'Inactive').
 *    (Seed defaults: Basic 3500 LKR, Standard 5500 LKR, Premium 8500 LKR).
 * 4. Define AppSettings schema (key-value store for gym info and admin
 *    notification preferences).
 * 5. Export compiled Mongoose models.
 * ============================================================================
 */
