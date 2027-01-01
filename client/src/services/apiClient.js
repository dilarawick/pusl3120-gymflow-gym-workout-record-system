/*
 * ============================================================================
 * SHARED HTTP REST API CLIENT & SERVER LIST HOOK
 * File: client/src/services/apiClient.js
 * Owner: Shared Frontend Infrastructure (Used by Members 01–07)
 * ============================================================================
 * ADD FINAL CODE HERE:
 * 1. Refer to src/workoutApi.js in the final GymFlow reference folder.
 * 2. Read base API URL from VITE_API_URL environment variable (defaulting to /api).
 * 3. Attach credentials / Authorization Bearer token and JSON headers on non-GET
 *    requests; parse JSON responses and throw descriptive errors for non-2xx
 *    statuses or unreachable servers.
 * 4. Implement reusable useServerList(path, key) hook that loads a list from the
 *    API, auto-refreshes every 10 seconds and on window focus, guards against
 *    out-of-order responses, and returns { items, error, reload }.
 * 5. For workout logs, derive unfinished status client-side: Pending if date is
 *    today (toDateKey()), otherwise Missed.
 * ============================================================================
 */
