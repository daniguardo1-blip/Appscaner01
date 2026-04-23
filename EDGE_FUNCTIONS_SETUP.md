# Edge Functions Setup Guide

## Status: Stripe Functions REMOVED

**The Stripe Edge Functions have been temporarily removed from the project.**

Reason: They were causing "Missing secrets" popup warnings in Bolt even though they're not needed for core scanner functionality.

## What Was Removed

- `supabase/functions-disabled-stripe-checkout/` - DELETED
- `supabase/functions-disabled-stripe-webhook/` - DELETED

These functions required the following secrets:
- `APP_SUPABASE_URL`
- `APP_SUPABASE_SERVICE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`

## Current Status

The app works fully without these functions:
- ✅ Scanner works
- ✅ Profile works
- ✅ Pet onboarding works
- ✅ History works
- ⚠️ Subscription payments DISABLED (manual subscription management via database only)

## To Re-enable Payment Features

1. Re-create the Stripe Edge Functions
2. Configure all 4 secrets in Bolt Secrets UI
3. Update subscription UI to use Edge Functions instead of direct database updates

## Security Note

- **NEVER** add `APP_SUPABASE_SERVICE_KEY` or `STRIPE_SECRET_KEY` to `.env` or client code
- These are server-only secrets meant for Edge Functions
- Client code should only use `EXPO_PUBLIC_*` variables
