import { type Kysely, sql } from 'kysely'

// `any` is required here since migrations should be frozen in time. alternatively, keep a "snapshot" db interface.
export async function up(db: Kysely<any>): Promise<void> {
  await sql`CREATE EXTENSION IF NOT EXISTS cube`.execute(db)

  await db.schema
    .createTable('dispenses')
    .addColumn('id', 'uuid', (col) => col.primaryKey())
    .addColumn('substrate_manufacturer', 'text', (col) => col.notNull())
    .addColumn('substrate_level', 'int4', (col) => col.notNull())
    .addColumn('substrate_curliness', 'text', (col) => col.notNull())
    .addColumn('formula', 'text', (col) => col.notNull())
    .addColumn('pre_l', 'float8', (col) => col.notNull())
    .addColumn('pre_a', 'float8', (col) => col.notNull())
    .addColumn('pre_b', 'float8', (col) => col.notNull())
    .addColumn('post_l', 'float8', (col) => col.notNull())
    .addColumn('post_a', 'float8', (col) => col.notNull())
    .addColumn('post_b', 'float8', (col) => col.notNull())
    .addColumn('processing_time', 'int4', (col) => col.notNull())
    .addColumn('created_at', 'timestamp', (col) => col.notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.notNull())
    .addColumn('lab', sql`cube`, (col) =>
      col.generatedAlwaysAs(sql`cube(array[post_l, post_a, post_b])`).stored(),
    )
    .execute()

  await db.schema
    .createIndex('dispenses_lab_idx')
    .on('dispenses')
    .using('gist')
    .column('lab')
    .execute()

  await db.schema
    .createIndex('dispenses_formula_idx')
    .on('dispenses')
    .columns(['formula'])
    .execute()
}

// `any` is required here since migrations should be frozen in time. alternatively, keep a "snapshot" db interface.
export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('dispenses').execute()
}
