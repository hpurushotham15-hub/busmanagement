const pool = require('../config/db');

async function migrate() {
  const queries = [
    "ALTER TABLE buses ADD COLUMN registration_number VARCHAR(100) NULL AFTER driver_id",
    "ALTER TABLE buses ADD COLUMN bus_model VARCHAR(100) NULL AFTER registration_number",
    "ALTER TABLE buses ADD COLUMN manufacturer VARCHAR(100) NULL AFTER bus_model",
    "ALTER TABLE buses ADD COLUMN manufactured_year INT NULL AFTER manufacturer",
    "ALTER TABLE buses ADD COLUMN insurance_company VARCHAR(100) NULL AFTER manufactured_year",
    "ALTER TABLE buses ADD COLUMN insurance_policy_number VARCHAR(100) NULL AFTER insurance_company",
    "ALTER TABLE buses ADD COLUMN insurance_expiry DATE NULL AFTER insurance_policy_number",
  ];

  for (const query of queries) {
    try {
      await pool.execute(query);
      console.log('Applied:', query);
    } catch (error) {
      if (error.code === 'ER_DUP_FIELDNAME' || error.message.includes('Duplicate column name')) {
        console.log('Skipped existing column:', query);
      } else {
        console.error('Migration failed for:', query);
        console.error(error);
      }
    }
  }

  console.log('Bus details migration complete.');
  process.exit(0);
}

migrate();
