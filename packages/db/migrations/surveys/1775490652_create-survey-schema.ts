import { type Kysely, sql } from 'kysely'

// `any` is required here since migrations should be frozen in time. alternatively, keep a "snapshot" db interface.
export async function up(db: Kysely<any>): Promise<void> {
  await sql`CREATE EXTENSION IF NOT EXISTS pgcrypto`.execute(db)

  await sql`
    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1
        FROM pg_type
        WHERE typname = 'question_type'
      ) THEN
        CREATE TYPE question_type AS ENUM ('text', 'select');
      END IF;
    END
    $$;
  `.execute(db)

  await db.schema
    .createTable('users')
    .ifNotExists()
    .addColumn('id', 'uuid', (col) =>
      col.primaryKey().notNull().defaultTo(sql`gen_random_uuid()`),
    )
    .addColumn('email', 'text', (col) => col.notNull().unique())
    .addColumn('created_at', 'timestamptz', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .addColumn('updated_at', 'timestamptz', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .execute()

  await db.schema
    .createTable('surveys')
    .ifNotExists()
    .addColumn('id', 'uuid', (col) =>
      col.primaryKey().notNull().defaultTo(sql`gen_random_uuid()`),
    )
    .addColumn('name', 'text', (col) => col.notNull())
    .addColumn('created_at', 'timestamptz', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .addColumn('updated_at', 'timestamptz', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .execute()

  await db.schema
    .createTable('questions')
    .ifNotExists()
    .addColumn('id', 'uuid', (col) =>
      col.primaryKey().notNull().defaultTo(sql`gen_random_uuid()`),
    )
    .addColumn('survey_id', 'uuid', (col) =>
      col.notNull().references('surveys.id').onDelete('cascade'),
    )
    .addColumn('title', 'text', (col) => col.notNull())
    .addColumn('type', sql`question_type`, (col) => col.notNull())
    .addColumn('options', 'jsonb')
    .addColumn('created_at', 'timestamptz', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .addColumn('updated_at', 'timestamptz', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .execute()

  await db.schema
    .createIndex('questions_survey_id_idx')
    .ifNotExists()
    .on('questions')
    .column('survey_id')
    .execute()

  await db.schema
    .createTable('survey_responses')
    .ifNotExists()
    .addColumn('id', 'uuid', (col) =>
      col.primaryKey().notNull().defaultTo(sql`gen_random_uuid()`),
    )
    .addColumn('user_id', 'uuid', (col) =>
      col.notNull().references('users.id').onDelete('cascade'),
    )
    .addColumn('survey_id', 'uuid', (col) =>
      col.notNull().references('surveys.id').onDelete('cascade'),
    )
    .addColumn('created_at', 'timestamptz', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .addColumn('updated_at', 'timestamptz', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .execute()

  await db.schema
    .createIndex('survey_responses_user_id_idx')
    .ifNotExists()
    .on('survey_responses')
    .column('user_id')
    .execute()

  await db.schema
    .createIndex('survey_responses_survey_id_idx')
    .ifNotExists()
    .on('survey_responses')
    .column('survey_id')
    .execute()

  await db.schema
    .createTable('answers')
    .ifNotExists()
    .addColumn('id', 'uuid', (col) =>
      col.primaryKey().notNull().defaultTo(sql`gen_random_uuid()`),
    )
    .addColumn('survey_response_id', 'uuid', (col) =>
      col.notNull().references('survey_responses.id').onDelete('cascade'),
    )
    .addColumn('question_id', 'uuid', (col) =>
      col.notNull().references('questions.id').onDelete('cascade'),
    )
    .addColumn('value', 'text', (col) => col.notNull())
    .addColumn('created_at', 'timestamptz', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .addColumn('updated_at', 'timestamptz', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .addUniqueConstraint('answers_survey_response_id_question_id_key', [
      'survey_response_id',
      'question_id',
    ])
    .execute()

  await db.schema
    .createIndex('answers_survey_response_id_idx')
    .ifNotExists()
    .on('answers')
    .column('survey_response_id')
    .execute()

  await db.schema
    .createIndex('answers_question_id_idx')
    .ifNotExists()
    .on('answers')
    .column('question_id')
    .execute()
}

// `any` is required here since migrations should be frozen in time. alternatively, keep a "snapshot" db interface.
export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('answers').ifExists().execute()
  await db.schema.dropTable('survey_responses').ifExists().execute()
  await db.schema.dropTable('questions').ifExists().execute()
  await db.schema.dropTable('surveys').ifExists().execute()
  await db.schema.dropTable('users').ifExists().execute()

  await sql`DROP TYPE IF EXISTS question_type`.execute(db)
}
