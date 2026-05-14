const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase URL or Key in .env");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkAdmins() {
  const { data, error, count } = await supabase
    .from('profiles')
    .select('*', { count: 'exact' });

  if (error) {
    console.error("Error fetching admins:", error);
    return;
  }

  console.log(`\n--- Admin Count ---`);
  console.log(`Total Admins: ${count}`);
  console.log(`\n--- Admin List ---`);
  data.forEach((admin, i) => {
    console.log(`${i + 1}. ${admin.full_name} (${admin.email})`);
  });
}

checkAdmins();
