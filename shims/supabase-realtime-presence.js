// Shim for @supabase/realtime-js's phoenix presenceAdapter.
// The realtime module is not used in this app (we use Supabase only for
// REST + vector RPC calls). This stub prevents Metro from crashing on
// the missing native phoenix dependency.
module.exports = {};
