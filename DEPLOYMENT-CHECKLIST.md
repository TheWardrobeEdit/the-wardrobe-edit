# Deployment and test checklist

1. Download a backup of the current GitHub repository before replacing anything.
2. Extract this ZIP and upload the *contents* of the extracted folder into the repository root.
3. Keep the existing `supabase/schema.sql` file and existing RLS policies; this package intentionally does not replace the schema.
4. Commit changes and wait for the Cloudflare deployment to finish.
5. Test sign-in with an existing account. Confirm its wardrobe is still present.
6. Add, edit and delete a temporary garment. Refresh and confirm the changes persist.
7. Test a second account and confirm its wardrobe is separate and initially empty.
8. Test generator style selection, weather, season, manual assessment, save/like/dislike.
9. Test planner, saved looks, shopping shortlist, Style DNA and JSON export.
10. Test mobile layout and navigation.
11. If any account data is missing or a sync error appears, stop testing and restore the repository backup; do not run destructive SQL.
