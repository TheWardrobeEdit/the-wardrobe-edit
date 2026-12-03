# THE WARDROBE EDIT — V2 project package

This package is a replacement static website project for the existing Cloudflare Workers deployment.

## Important compatibility notes
- `assets/config.js` retains the existing Supabase project URL and public publishable key.
- `scripts/account-sync.js` retains the existing `style_profiles` JSON storage contract and the existing `twe_*` local-storage keys.
- The app does not seed a sample wardrobe. New accounts begin with empty arrays.
- No database schema changes or destructive SQL are included.
- Keep the existing Supabase Row Level Security policies in place.
- Do not add a Supabase service-role key to browser files.

## Files
- `index.html`: public landing page
- `login.html`, `register.html`, `forgot-password.html`, `reset-password.html`: authentication pages
- `dashboard.html`: authenticated shell
- `legacy-v0.7.html`: application UI loaded by the dashboard (filename retained for compatibility)
- `assets/site.css`: public/auth page styling
- `assets/config.js`: existing public Supabase configuration
- `scripts/`: Supabase client, auth and per-account data sync
- `wrangler.jsonc`: Cloudflare static assets configuration

## Deployment
Back up the existing repository before replacing files. Upload the extracted contents to the repository root, preserving folder names. Do not upload the outer ZIP folder as a nested directory. Commit and allow Cloudflare to deploy.

## Current feature implementation
The studio includes wardrobe CRUD, combined filters, seasons, style selections, a rule-based outfit scoring generator, manual assessment, planner, saved looks, shopping category ideas, Style DNA, and JSON export. Shopping ideas are category suggestions, not live retailer inventory. Outfit scores are heuristic estimates, not an external AI service.

## Validation still required
Test login, registration, email verification, password reset, account isolation, reading and saving existing `style_profiles` records, garment add/edit/delete, mobile navigation, and Cloudflare routing before making the update public.
