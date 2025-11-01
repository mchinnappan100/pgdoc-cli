#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const commands = {
  'psql-help': {
    title: 'PostgreSQL psql Command Line Options',
    description: 'Interactive terminal for PostgreSQL',
    sections: [
      {
        name: 'General Options',
        commands: [
          { cmd: 'psql', desc: 'Connect to default database', example: 'psql' },
          { cmd: 'psql -d mydb', desc: 'Connect to specific database', example: 'psql -d mydb' },
          { cmd: 'psql -U username -d mydb', desc: 'Connect as specific user', example: 'psql -U postgres -d mydb' },
          { cmd: 'psql -h localhost -p 5432', desc: 'Connect to specific host and port', example: 'psql -h localhost -p 5432 -d mydb' },
          { cmd: 'psql -c "SELECT version();"', desc: 'Execute single command and exit', example: 'psql -d mydb -c "SELECT version();"' },
          { cmd: 'psql -f script.sql', desc: 'Execute commands from file', example: 'psql -d mydb -f init.sql' },
          { cmd: 'psql -l', desc: 'List all databases', example: 'psql -l' },
          { cmd: 'psql --version', desc: 'Show PostgreSQL version', example: 'psql --version' }
        ]
      },
      {
        name: 'Output Format Options',
        commands: [
          { cmd: 'psql -H', desc: 'HTML table output', example: 'psql -d mydb -H -c "SELECT * FROM users;"' },
          { cmd: 'psql --csv', desc: 'CSV output format', example: 'psql -d mydb --csv -c "SELECT * FROM users;"' },
          { cmd: 'psql -A', desc: 'Unaligned table output', example: 'psql -d mydb -A -c "SELECT * FROM users;"' },
          { cmd: 'psql -t', desc: 'Tuples only (no headers)', example: 'psql -d mydb -t -c "SELECT name FROM users;"' },
          { cmd: 'psql -x', desc: 'Expanded table output', example: 'psql -d mydb -x -c "SELECT * FROM users LIMIT 1;"' }
        ]
      },
      {
        name: 'Connection Options',
        commands: [
          { cmd: 'psql -h hostname', desc: 'Database server host', example: 'psql -h db.example.com -d mydb' },
          { cmd: 'psql -p 5432', desc: 'Database server port', example: 'psql -h localhost -p 5432' },
          { cmd: 'psql -U username', desc: 'Database username', example: 'psql -U admin -d mydb' },
          { cmd: 'psql -W', desc: 'Force password prompt', example: 'psql -U admin -W -d mydb' }
        ]
      }
    ]
  },
  'psql-internal': {
    title: 'PostgreSQL Internal Commands (Inside psql shell)',
    description: 'Commands available within the psql interactive terminal',
    sections: [
      {
        name: 'Database Operations',
        commands: [
          { cmd: '\\l or \\list', desc: 'List all databases', example: '\\l' },
          { cmd: '\\c dbname', desc: 'Connect to database', example: '\\c mydb' },
          { cmd: '\\c dbname username', desc: 'Connect as different user', example: '\\c mydb postgres' },
          { cmd: 'CREATE DATABASE', desc: 'Create new database', example: 'CREATE DATABASE mydb WITH ENCODING \'UTF8\' LC_COLLATE=\'en_US.UTF-8\' LC_CTYPE=\'en_US.UTF-8\' TEMPLATE template0;' },
          { cmd: 'DROP DATABASE', desc: 'Delete database', example: 'DROP DATABASE IF EXISTS mydb;' },
          { cmd: 'ALTER DATABASE', desc: 'Modify database', example: 'ALTER DATABASE mydb RENAME TO mynewdb;' }
        ]
      },
      {
        name: 'Schema & Table Information',
        commands: [
          { cmd: '\\dt', desc: 'List all tables', example: '\\dt' },
          { cmd: '\\dt+', desc: 'List tables with details', example: '\\dt+' },
          { cmd: '\\d tablename', desc: 'Describe table structure', example: '\\d users' },
          { cmd: '\\d+ tablename', desc: 'Detailed table description', example: '\\d+ users' },
          { cmd: '\\dn', desc: 'List all schemas', example: '\\dn' },
          { cmd: '\\dv', desc: 'List all views', example: '\\dv' },
          { cmd: '\\di', desc: 'List all indexes', example: '\\di' },
          { cmd: '\\ds', desc: 'List all sequences', example: '\\ds' }
        ]
      },
      {
        name: 'User & Permission Management',
        commands: [
          { cmd: '\\du', desc: 'List all users/roles', example: '\\du' },
          { cmd: 'CREATE USER', desc: 'Create new user', example: 'CREATE USER john WITH PASSWORD \'secure123\';' },
          { cmd: 'CREATE ROLE', desc: 'Create new role', example: 'CREATE ROLE admin WITH LOGIN PASSWORD \'admin123\' CREATEDB;' },
          { cmd: 'GRANT', desc: 'Grant permissions', example: 'GRANT ALL PRIVILEGES ON DATABASE mydb TO john;' },
          { cmd: 'REVOKE', desc: 'Revoke permissions', example: 'REVOKE ALL PRIVILEGES ON DATABASE mydb FROM john;' },
          { cmd: 'ALTER USER', desc: 'Modify user', example: 'ALTER USER john WITH PASSWORD \'newpass123\';' }
        ]
      },
      {
        name: 'Table Creation & Modification',
        commands: [
          { cmd: 'CREATE TABLE', desc: 'Create new table', example: `CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);` },
          { cmd: 'ALTER TABLE ADD', desc: 'Add column', example: 'ALTER TABLE users ADD COLUMN age INTEGER;' },
          { cmd: 'ALTER TABLE DROP', desc: 'Drop column', example: 'ALTER TABLE users DROP COLUMN age;' },
          { cmd: 'ALTER TABLE RENAME', desc: 'Rename column', example: 'ALTER TABLE users RENAME COLUMN username TO user_name;' },
          { cmd: 'DROP TABLE', desc: 'Delete table', example: 'DROP TABLE IF EXISTS users CASCADE;' }
        ]
      },
      {
        name: 'Index Management',
        commands: [
          { cmd: 'CREATE INDEX', desc: 'Create basic index', example: 'CREATE INDEX idx_users_email ON users(email);' },
          { cmd: 'CREATE UNIQUE INDEX', desc: 'Create unique index', example: 'CREATE UNIQUE INDEX idx_users_username ON users(username);' },
          { cmd: 'CREATE INDEX (multi-column)', desc: 'Create multi-column index', example: 'CREATE INDEX idx_users_name_email ON users(username, email);' },
          { cmd: 'CREATE INDEX (partial)', desc: 'Create partial index', example: 'CREATE INDEX idx_active_users ON users(email) WHERE active = true;' },
          { cmd: 'CREATE INDEX (expression)', desc: 'Create expression index', example: 'CREATE INDEX idx_users_lower_email ON users(LOWER(email));' },
          { cmd: 'DROP INDEX', desc: 'Delete index', example: 'DROP INDEX IF EXISTS idx_users_email;' },
          { cmd: '\\di tablename', desc: 'List indexes for table', example: '\\di users' }
        ]
      },
      {
        name: 'Extensions',
        commands: [
          { cmd: '\\dx', desc: 'List installed extensions', example: '\\dx' },
          { cmd: 'CREATE EXTENSION', desc: 'Install extension', example: 'CREATE EXTENSION IF NOT EXISTS "uuid-ossp";' },
          { cmd: 'CREATE EXTENSION (pg_trgm)', desc: 'Install trigram extension', example: 'CREATE EXTENSION IF NOT EXISTS pg_trgm;' },
          { cmd: 'CREATE EXTENSION (postgis)', desc: 'Install PostGIS extension', example: 'CREATE EXTENSION IF NOT EXISTS postgis;' },
          { cmd: 'CREATE EXTENSION (hstore)', desc: 'Install hstore extension', example: 'CREATE EXTENSION IF NOT EXISTS hstore;' },
          { cmd: 'DROP EXTENSION', desc: 'Uninstall extension', example: 'DROP EXTENSION IF EXISTS "uuid-ossp" CASCADE;' }
        ]
      },
      {
        name: 'Backup & Restore',
        commands: [
          { cmd: 'pg_dump', desc: 'Backup single database', example: 'pg_dump -U postgres -d mydb > backup.sql' },
          { cmd: 'pg_dump (custom format)', desc: 'Backup in custom format', example: 'pg_dump -U postgres -Fc -d mydb -f backup.dump' },
          { cmd: 'pg_dump (schema only)', desc: 'Backup schema only', example: 'pg_dump -U postgres -s -d mydb > schema.sql' },
          { cmd: 'pg_dump (data only)', desc: 'Backup data only', example: 'pg_dump -U postgres -a -d mydb > data.sql' },
          { cmd: 'pg_dump (table)', desc: 'Backup single table', example: 'pg_dump -U postgres -t users -d mydb > users.sql' },
          { cmd: 'pg_dumpall', desc: 'Backup all databases', example: 'pg_dumpall -U postgres > all_backup.sql' },
          { cmd: 'psql (restore)', desc: 'Restore from SQL backup', example: 'psql -U postgres -d mydb < backup.sql' },
          { cmd: 'pg_restore', desc: 'Restore from custom format', example: 'pg_restore -U postgres -d mydb backup.dump' }
        ]
      },
      {
        name: 'Query Execution',
        commands: [
          { cmd: 'SELECT', desc: 'Basic query', example: 'SELECT * FROM users LIMIT 10;' },
          { cmd: 'INSERT', desc: 'Insert data', example: 'INSERT INTO users (username, email) VALUES (\'john\', \'john@example.com\');' },
          { cmd: 'UPDATE', desc: 'Update data', example: 'UPDATE users SET email = \'newemail@example.com\' WHERE username = \'john\';' },
          { cmd: 'DELETE', desc: 'Delete data', example: 'DELETE FROM users WHERE username = \'john\';' },
          { cmd: '\\x', desc: 'Toggle expanded output', example: '\\x\nSELECT * FROM users LIMIT 1;' },
          { cmd: '\\timing', desc: 'Toggle query timing', example: '\\timing\nSELECT COUNT(*) FROM users;' }
        ]
      },
      {
        name: 'Transaction Management',
        commands: [
          { cmd: 'BEGIN', desc: 'Start transaction', example: 'BEGIN;\nUPDATE users SET active = true WHERE id = 1;\nCOMMIT;' },
          { cmd: 'COMMIT', desc: 'Commit transaction', example: 'COMMIT;' },
          { cmd: 'ROLLBACK', desc: 'Rollback transaction', example: 'ROLLBACK;' },
          { cmd: 'SAVEPOINT', desc: 'Create savepoint', example: 'SAVEPOINT my_savepoint;' },
          { cmd: 'ROLLBACK TO', desc: 'Rollback to savepoint', example: 'ROLLBACK TO my_savepoint;' }
        ]
      },
      {
        name: 'Performance & Monitoring',
        commands: [
          { cmd: 'EXPLAIN', desc: 'Show query plan', example: 'EXPLAIN SELECT * FROM users WHERE email = \'test@example.com\';' },
          { cmd: 'EXPLAIN ANALYZE', desc: 'Execute and show plan', example: 'EXPLAIN ANALYZE SELECT * FROM users WHERE email = \'test@example.com\';' },
          { cmd: 'VACUUM', desc: 'Reclaim storage', example: 'VACUUM users;' },
          { cmd: 'VACUUM FULL', desc: 'Full vacuum', example: 'VACUUM FULL users;' },
          { cmd: 'ANALYZE', desc: 'Update statistics', example: 'ANALYZE users;' },
          { cmd: 'REINDEX', desc: 'Rebuild index', example: 'REINDEX TABLE users;' }
        ]
      },
      {
        name: 'Help & Information',
        commands: [
          { cmd: '\\?', desc: 'List all psql commands', example: '\\?' },
          { cmd: '\\h', desc: 'SQL command help', example: '\\h CREATE TABLE' },
          { cmd: '\\h COMMAND', desc: 'Help for specific command', example: '\\h SELECT' },
          { cmd: '\\q', desc: 'Quit psql', example: '\\q' },
          { cmd: '\\! command', desc: 'Execute shell command', example: '\\! ls -la' },
          { cmd: '\\i filename', desc: 'Execute SQL from file', example: '\\i init.sql' },
          { cmd: '\\o filename', desc: 'Send output to file', example: '\\o output.txt\nSELECT * FROM users;' }
        ]
      },
      {
        name: 'Foreign Keys & Constraints',
        commands: [
          { cmd: 'PRIMARY KEY', desc: 'Add primary key', example: 'ALTER TABLE users ADD PRIMARY KEY (id);' },
          { cmd: 'FOREIGN KEY', desc: 'Add foreign key', example: `ALTER TABLE orders 
ADD CONSTRAINT fk_user 
FOREIGN KEY (user_id) 
REFERENCES users(id) 
ON DELETE CASCADE;` },
          { cmd: 'UNIQUE CONSTRAINT', desc: 'Add unique constraint', example: 'ALTER TABLE users ADD CONSTRAINT unique_email UNIQUE (email);' },
          { cmd: 'CHECK CONSTRAINT', desc: 'Add check constraint', example: 'ALTER TABLE products ADD CONSTRAINT check_price CHECK (price > 0);' },
          { cmd: 'NOT NULL', desc: 'Add not null constraint', example: 'ALTER TABLE users ALTER COLUMN email SET NOT NULL;' },
          { cmd: 'DROP CONSTRAINT', desc: 'Remove constraint', example: 'ALTER TABLE users DROP CONSTRAINT unique_email;' },
          { cmd: '\\d+ table', desc: 'View all constraints', example: '\\d+ users' }
        ]
      },
      {
        name: 'Views & Materialized Views',
        commands: [
          { cmd: 'CREATE VIEW', desc: 'Create simple view', example: `CREATE VIEW active_users AS
SELECT id, username, email 
FROM users 
WHERE active = true;` },
          { cmd: 'CREATE OR REPLACE VIEW', desc: 'Update existing view', example: `CREATE OR REPLACE VIEW active_users AS
SELECT id, username, email, created_at 
FROM users 
WHERE active = true;` },
          { cmd: 'CREATE MATERIALIZED VIEW', desc: 'Create materialized view', example: `CREATE MATERIALIZED VIEW user_stats AS
SELECT 
    DATE_TRUNC('day', created_at) as date,
    COUNT(*) as user_count
FROM users
GROUP BY DATE_TRUNC('day', created_at);` },
          { cmd: 'REFRESH MATERIALIZED VIEW', desc: 'Refresh materialized view', example: 'REFRESH MATERIALIZED VIEW user_stats;' },
          { cmd: 'DROP VIEW', desc: 'Delete view', example: 'DROP VIEW IF EXISTS active_users;' },
          { cmd: '\\dv', desc: 'List all views', example: '\\dv' },
          { cmd: '\\dm', desc: 'List materialized views', example: '\\dm' }
        ]
      },
      {
        name: 'Functions & Stored Procedures',
        commands: [
          { cmd: 'CREATE FUNCTION', desc: 'Create simple function', example: `CREATE OR REPLACE FUNCTION get_user_count()
RETURNS INTEGER AS $
BEGIN
    RETURN (SELECT COUNT(*) FROM users);
END;
$ LANGUAGE plpgsql;` },
          { cmd: 'CREATE FUNCTION (with params)', desc: 'Function with parameters', example: `CREATE OR REPLACE FUNCTION get_user_by_email(p_email VARCHAR)
RETURNS TABLE(id INT, username VARCHAR, email VARCHAR) AS $
BEGIN
    RETURN QUERY
    SELECT u.id, u.username, u.email
    FROM users u
    WHERE u.email = p_email;
END;
$ LANGUAGE plpgsql;` },
          { cmd: 'CREATE PROCEDURE', desc: 'Create stored procedure', example: `CREATE OR REPLACE PROCEDURE update_user_status(
    p_user_id INT,
    p_active BOOLEAN
)
LANGUAGE plpgsql AS $
BEGIN
    UPDATE users 
    SET active = p_active, updated_at = NOW()
    WHERE id = p_user_id;
END;
$;` },
          { cmd: 'CALL PROCEDURE', desc: 'Execute stored procedure', example: 'CALL update_user_status(1, false);' },
          { cmd: 'DROP FUNCTION', desc: 'Delete function', example: 'DROP FUNCTION IF EXISTS get_user_count();' },
          { cmd: '\\df', desc: 'List all functions', example: '\\df' },
          { cmd: '\\sf function_name', desc: 'Show function definition', example: '\\sf get_user_count' }
        ]
      },
      {
        name: 'Triggers',
        commands: [
          { cmd: 'CREATE TRIGGER', desc: 'Create basic trigger', example: `CREATE TRIGGER update_timestamp
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_modified_column();` },
          { cmd: 'CREATE TRIGGER FUNCTION', desc: 'Create trigger function', example: `CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$ LANGUAGE plpgsql;` },
          { cmd: 'CREATE TRIGGER (audit)', desc: 'Audit trigger example', example: `CREATE OR REPLACE FUNCTION audit_user_changes()
RETURNS TRIGGER AS $
BEGIN
    INSERT INTO user_audit(user_id, action, changed_at)
    VALUES (NEW.id, TG_OP, NOW());
    RETURN NEW;
END;
$ LANGUAGE plpgsql;

CREATE TRIGGER user_audit_trigger
AFTER INSERT OR UPDATE OR DELETE ON users
FOR EACH ROW
EXECUTE FUNCTION audit_user_changes();` },
          { cmd: 'DROP TRIGGER', desc: 'Delete trigger', example: 'DROP TRIGGER IF EXISTS update_timestamp ON users;' },
          { cmd: '\\dy', desc: 'List all triggers', example: '\\dy' }
        ]
      },
      {
        name: 'Sequences',
        commands: [
          { cmd: 'CREATE SEQUENCE', desc: 'Create custom sequence', example: 'CREATE SEQUENCE order_number_seq START 1000 INCREMENT 1;' },
          { cmd: 'nextval()', desc: 'Get next sequence value', example: "SELECT nextval('order_number_seq');" },
          { cmd: 'currval()', desc: 'Get current sequence value', example: "SELECT currval('order_number_seq');" },
          { cmd: 'setval()', desc: 'Set sequence value', example: "SELECT setval('order_number_seq', 5000);" },
          { cmd: 'ALTER SEQUENCE', desc: 'Modify sequence', example: 'ALTER SEQUENCE order_number_seq RESTART WITH 1000;' },
          { cmd: 'DROP SEQUENCE', desc: 'Delete sequence', example: 'DROP SEQUENCE IF EXISTS order_number_seq;' },
          { cmd: '\\ds', desc: 'List all sequences', example: '\\ds' }
        ]
      },
      {
        name: 'Full-Text Search',
        commands: [
          { cmd: 'CREATE tsvector column', desc: 'Add full-text search column', example: 'ALTER TABLE articles ADD COLUMN search_vector tsvector;' },
          { cmd: 'UPDATE tsvector', desc: 'Populate search vector', example: "UPDATE articles SET search_vector = to_tsvector('english', title || ' ' || content);" },
          { cmd: 'CREATE GIN INDEX', desc: 'Index for full-text search', example: 'CREATE INDEX idx_articles_search ON articles USING GIN(search_vector);' },
          { cmd: 'FULL-TEXT SEARCH', desc: 'Search with ranking', example: `SELECT title, 
       ts_rank(search_vector, query) as rank
FROM articles, 
     to_tsquery('english', 'postgresql & database') query
WHERE search_vector @@ query
ORDER BY rank DESC;` },
          { cmd: 'SEARCH with headline', desc: 'Highlight search results', example: `SELECT title,
       ts_headline('english', content, query) as snippet
FROM articles,
     to_tsquery('english', 'postgresql') query
WHERE search_vector @@ query;` }
        ]
      },
      {
        name: 'JSON & JSONB Operations',
        commands: [
          { cmd: 'CREATE JSONB column', desc: 'Add JSONB column', example: 'ALTER TABLE users ADD COLUMN metadata JSONB;' },
          { cmd: 'INSERT JSON', desc: 'Insert JSON data', example: `INSERT INTO users (username, metadata) 
VALUES ('john', '{"age": 30, "city": "NYC", "tags": ["developer", "postgres"]}'::jsonb);` },
          { cmd: 'QUERY JSON field', desc: 'Extract JSON field', example: "SELECT metadata->>'age' as age FROM users;" },
          { cmd: 'QUERY nested JSON', desc: 'Query nested JSON', example: "SELECT metadata->'address'->>'city' as city FROM users;" },
          { cmd: 'JSON contains', desc: 'Check if JSON contains value', example: "SELECT * FROM users WHERE metadata @> '{\"city\": \"NYC\"}';" },
          { cmd: 'JSON array contains', desc: 'Check array membership', example: "SELECT * FROM users WHERE metadata->'tags' ? 'developer';" },
          { cmd: 'CREATE GIN INDEX (jsonb)', desc: 'Index JSONB column', example: 'CREATE INDEX idx_users_metadata ON users USING GIN(metadata);' },
          { cmd: 'UPDATE JSON field', desc: 'Update specific JSON field', example: "UPDATE users SET metadata = jsonb_set(metadata, '{age}', '31') WHERE username = 'john';" }
        ]
      },
      {
        name: 'Array Operations',
        commands: [
          { cmd: 'CREATE array column', desc: 'Add array column', example: 'ALTER TABLE users ADD COLUMN tags TEXT[];' },
          { cmd: 'INSERT array', desc: 'Insert array data', example: "INSERT INTO users (username, tags) VALUES ('john', ARRAY['developer', 'postgres', 'python']);" },
          { cmd: 'QUERY array element', desc: 'Access array element', example: 'SELECT tags[1] FROM users;' },
          { cmd: 'ARRAY contains', desc: 'Check if array contains value', example: "SELECT * FROM users WHERE 'postgres' = ANY(tags);" },
          { cmd: 'ARRAY overlap', desc: 'Check array overlap', example: "SELECT * FROM users WHERE tags && ARRAY['postgres', 'mysql'];" },
          { cmd: 'UNNEST array', desc: 'Expand array to rows', example: 'SELECT username, unnest(tags) as tag FROM users;' },
          { cmd: 'CREATE GIN INDEX (array)', desc: 'Index array column', example: 'CREATE INDEX idx_users_tags ON users USING GIN(tags);' }
        ]
      },
      {
        name: 'Partitioning',
        commands: [
          { cmd: 'CREATE PARTITION (range)', desc: 'Create range partitioned table', example: `CREATE TABLE orders (
    id SERIAL,
    order_date DATE NOT NULL,
    amount DECIMAL(10,2),
    customer_id INT
) PARTITION BY RANGE (order_date);` },
          { cmd: 'CREATE PARTITION (list)', desc: 'Create list partitioned table', example: `CREATE TABLE users_by_country (
    id SERIAL,
    username VARCHAR(50),
    country VARCHAR(2)
) PARTITION BY LIST (country);` },
          { cmd: 'ADD PARTITION', desc: 'Create partition', example: `CREATE TABLE orders_2024_q1 PARTITION OF orders
FOR VALUES FROM ('2024-01-01') TO ('2024-04-01');` },
          { cmd: 'ADD LIST PARTITION', desc: 'Create list partition', example: `CREATE TABLE users_us PARTITION OF users_by_country
FOR VALUES IN ('US');` },
          { cmd: 'DETACH PARTITION', desc: 'Detach partition', example: 'ALTER TABLE orders DETACH PARTITION orders_2024_q1;' },
          { cmd: '\\d+ partitioned_table', desc: 'List partitions', example: '\\d+ orders' }
        ]
      },
      {
        name: 'Common Table Expressions (CTEs)',
        commands: [
          { cmd: 'WITH (simple CTE)', desc: 'Basic CTE', example: `WITH active_users AS (
    SELECT * FROM users WHERE active = true
)
SELECT COUNT(*) FROM active_users;` },
          { cmd: 'WITH (multiple CTEs)', desc: 'Multiple CTEs', example: `WITH 
    active_users AS (
        SELECT * FROM users WHERE active = true
    ),
    user_orders AS (
        SELECT user_id, COUNT(*) as order_count
        FROM orders
        GROUP BY user_id
    )
SELECT u.username, COALESCE(o.order_count, 0) as orders
FROM active_users u
LEFT JOIN user_orders o ON u.id = o.user_id;` },
          { cmd: 'WITH RECURSIVE', desc: 'Recursive CTE', example: `WITH RECURSIVE employee_hierarchy AS (
    SELECT id, name, manager_id, 1 as level
    FROM employees
    WHERE manager_id IS NULL
    UNION ALL
    SELECT e.id, e.name, e.manager_id, eh.level + 1
    FROM employees e
    JOIN employee_hierarchy eh ON e.manager_id = eh.id
)
SELECT * FROM employee_hierarchy ORDER BY level, name;` }
        ]
      },
      {
        name: 'Window Functions',
        commands: [
          { cmd: 'ROW_NUMBER()', desc: 'Assign row numbers', example: `SELECT 
    username, 
    created_at,
    ROW_NUMBER() OVER (ORDER BY created_at) as row_num
FROM users;` },
          { cmd: 'RANK() / DENSE_RANK()', desc: 'Ranking with gaps/no gaps', example: `SELECT 
    username, 
    score,
    RANK() OVER (ORDER BY score DESC) as rank,
    DENSE_RANK() OVER (ORDER BY score DESC) as dense_rank
FROM users;` },
          { cmd: 'PARTITION BY', desc: 'Window function with partition', example: `SELECT 
    username, 
    department,
    salary,
    AVG(salary) OVER (PARTITION BY department) as dept_avg
FROM employees;` },
          { cmd: 'LAG() / LEAD()', desc: 'Access previous/next row', example: `SELECT 
    order_date,
    amount,
    LAG(amount) OVER (ORDER BY order_date) as prev_amount,
    LEAD(amount) OVER (ORDER BY order_date) as next_amount
FROM orders;` },
          { cmd: 'NTILE()', desc: 'Divide into buckets', example: `SELECT 
    username,
    score,
    NTILE(4) OVER (ORDER BY score DESC) as quartile
FROM users;` }
        ]
      },
      {
        name: 'Advanced Queries',
        commands: [
          { cmd: 'UPSERT (ON CONFLICT)', desc: 'Insert or update', example: `INSERT INTO users (id, username, email) 
VALUES (1, 'john', 'john@example.com')
ON CONFLICT (id) 
DO UPDATE SET 
    username = EXCLUDED.username,
    email = EXCLUDED.email,
    updated_at = NOW();` },
          { cmd: 'RETURNING', desc: 'Return inserted/updated rows', example: `INSERT INTO users (username, email)
VALUES ('jane', 'jane@example.com')
RETURNING id, username, created_at;` },
          { cmd: 'LATERAL JOIN', desc: 'Lateral join for correlated subqueries', example: `SELECT u.username, o.order_count
FROM users u
CROSS JOIN LATERAL (
    SELECT COUNT(*) as order_count
    FROM orders
    WHERE user_id = u.id
) o;` },
          { cmd: 'DISTINCT ON', desc: 'Get first row per group', example: `SELECT DISTINCT ON (user_id)
    user_id, order_date, amount
FROM orders
ORDER BY user_id, order_date DESC;` },
          { cmd: 'CASE expression', desc: 'Conditional logic', example: `SELECT username,
    CASE 
        WHEN age < 18 THEN 'Minor'
        WHEN age < 65 THEN 'Adult'
        ELSE 'Senior'
    END as age_group
FROM users;` }
        ]
      },
      {
        name: 'Database Maintenance',
        commands: [
          { cmd: 'VACUUM', desc: 'Basic vacuum', example: 'VACUUM users;' },
          { cmd: 'VACUUM VERBOSE', desc: 'Vacuum with details', example: 'VACUUM VERBOSE users;' },
          { cmd: 'VACUUM FULL', desc: 'Full vacuum (locks table)', example: 'VACUUM FULL users;' },
          { cmd: 'ANALYZE', desc: 'Update statistics', example: 'ANALYZE users;' },
          { cmd: 'VACUUM ANALYZE', desc: 'Vacuum and analyze', example: 'VACUUM ANALYZE users;' },
          { cmd: 'REINDEX', desc: 'Rebuild index', example: 'REINDEX INDEX idx_users_email;' },
          { cmd: 'REINDEX TABLE', desc: 'Rebuild all table indexes', example: 'REINDEX TABLE users;' },
          { cmd: 'REINDEX DATABASE', desc: 'Rebuild all indexes', example: 'REINDEX DATABASE mydb;' },
          { cmd: 'Check bloat', desc: 'Query table bloat', example: `SELECT
    schemaname, tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname NOT IN ('pg_catalog', 'information_schema')
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;` }
        ]
      },
      {
        name: 'Monitoring & Statistics',
        commands: [
          { cmd: 'Active connections', desc: 'View current connections', example: 'SELECT * FROM pg_stat_activity;' },
          { cmd: 'Database size', desc: 'Check database sizes', example: `SELECT 
    datname,
    pg_size_pretty(pg_database_size(datname)) as size
FROM pg_database
ORDER BY pg_database_size(datname) DESC;` },
          { cmd: 'Table sizes', desc: 'Check table sizes', example: `SELECT
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS total_size,
    pg_size_pretty(pg_relation_size(schemaname||'.'||tablename)) AS table_size,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename) - pg_relation_size(schemaname||'.'||tablename)) AS index_size
FROM pg_tables
WHERE schemaname NOT IN ('pg_catalog', 'information_schema')
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;` },
          { cmd: 'Slow queries', desc: 'Find slow queries', example: `SELECT 
    query,
    calls,
    total_time,
    mean_time,
    max_time
FROM pg_stat_statements
ORDER BY mean_time DESC
LIMIT 10;` },
          { cmd: 'Index usage', desc: 'Check index usage statistics', example: `SELECT
    schemaname,
    tablename,
    indexname,
    idx_scan,
    idx_tup_read,
    idx_tup_fetch
FROM pg_stat_user_indexes
ORDER BY idx_scan DESC;` },
          { cmd: 'Kill connection', desc: 'Terminate backend connection', example: 'SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE pid = 12345;' },
          { cmd: 'Lock monitoring', desc: 'View current locks', example: 'SELECT * FROM pg_locks;' }
        ]
      },
      {
        name: 'Import & Export',
        commands: [
          { cmd: 'COPY TO (CSV)', desc: 'Export table to CSV', example: "\\COPY users TO '/tmp/users.csv' WITH CSV HEADER;" },
          { cmd: 'COPY FROM (CSV)', desc: 'Import CSV to table', example: "\\COPY users FROM '/tmp/users.csv' WITH CSV HEADER;" },
          { cmd: 'COPY (query)', desc: 'Export query results', example: "\\COPY (SELECT * FROM users WHERE active = true) TO '/tmp/active_users.csv' WITH CSV HEADER;" },
          { cmd: 'COPY (tab-delimited)', desc: 'Export with tabs', example: "\\COPY users TO '/tmp/users.txt' WITH DELIMITER E'\\t';" },
          { cmd: 'pg_dump (plain SQL)', desc: 'Export as plain SQL', example: 'pg_dump -U postgres -d mydb -f backup.sql' },
          { cmd: 'pg_dump (compressed)', desc: 'Export compressed', example: 'pg_dump -U postgres -Fc -d mydb -f backup.dump' },
          { cmd: 'pg_dump (directory)', desc: 'Export to directory format', example: 'pg_dump -U postgres -Fd -d mydb -f backup_dir' }
        ]
      }
    ]
  },
  'advanced-topics': {
    title: 'PostgreSQL Advanced Topics',
    description: 'Advanced PostgreSQL features and best practices',
    sections: [
      {
        name: 'Replication & High Availability',
        commands: [
          { cmd: 'Check replication status', desc: 'View replication slots', example: 'SELECT * FROM pg_replication_slots;' },
          { cmd: 'Replication lag', desc: 'Check replication lag', example: `SELECT 
    application_name,
    client_addr,
    state,
    sent_lsn,
    write_lsn,
    flush_lsn,
    replay_lsn,
    sync_state
FROM pg_stat_replication;` },
          { cmd: 'Create replication slot', desc: 'Create logical replication slot', example: "SELECT * FROM pg_create_logical_replication_slot('my_slot', 'pgoutput');" },
          { cmd: 'Drop replication slot', desc: 'Remove replication slot', example: "SELECT pg_drop_replication_slot('my_slot');" }
        ]
      },
      {
        name: 'Security & Access Control',
        commands: [
          { cmd: 'Row Level Security', desc: 'Enable RLS on table', example: `ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY user_access ON users
    FOR ALL
    USING (id = current_user_id());` },
          { cmd: 'Grant schema access', desc: 'Grant schema permissions', example: 'GRANT USAGE ON SCHEMA public TO myuser;' },
          { cmd: 'Grant table access', desc: 'Grant specific table permissions', example: 'GRANT SELECT, INSERT, UPDATE ON users TO myuser;' },
          { cmd: 'Grant column access', desc: 'Grant column-level permissions', example: 'GRANT SELECT (id, username), UPDATE (email) ON users TO myuser;' },
          { cmd: 'Revoke access', desc: 'Revoke permissions', example: 'REVOKE ALL PRIVILEGES ON TABLE users FROM myuser;' },
          { cmd: 'Set default privileges', desc: 'Set default table privileges', example: 'ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO readonly_user;' }
        ]
      },
      {
        name: 'Performance Tuning',
        commands: [
          { cmd: 'pg_stat_statements setup', desc: 'Enable query statistics', example: `-- In postgresql.conf:
-- shared_preload_libraries = 'pg_stat_statements'
-- Then restart and run:
CREATE EXTENSION pg_stat_statements;` },
          { cmd: 'Connection pooling check', desc: 'View connection statistics', example: `SELECT 
    datname,
    numbackends,
    xact_commit,
    xact_rollback,
    blks_read,
    blks_hit
FROM pg_stat_database;` },
          { cmd: 'Buffer cache hit ratio', desc: 'Check cache efficiency', example: `SELECT 
    sum(heap_blks_read) as heap_read,
    sum(heap_blks_hit)  as heap_hit,
    sum(heap_blks_hit) / (sum(heap_blks_hit) + sum(heap_blks_read)) as cache_hit_ratio
FROM pg_statio_user_tables;` },
          { cmd: 'Missing indexes', desc: 'Find tables needing indexes', example: `SELECT
    schemaname,
    tablename,
    seq_scan,
    seq_tup_read,
    idx_scan,
    seq_tup_read / seq_scan as avg_seq_tup
FROM pg_stat_user_tables
WHERE seq_scan > 0
ORDER BY seq_tup_read DESC
LIMIT 10;` }
        ]
      }
    ]
  }
};

function generateHTML(topic) {
  const data = commands[topic];
  if (!data) {
    console.error(`Topic '${topic}' not found. Available topics: ${Object.keys(commands).join(', ')}`);
    process.exit(1);
  }

  const html = `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.title}</title>
    <link rel="icon" type="image/x-icon" href="https://mohan-chinnappan-n5.github.io/dfv/img/mc_favIcon.ico" />
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Inter:wght@400;500;600;700&display=swap');
        
        body {
            font-family: 'Inter', sans-serif;
        }
        
        code, pre {
            font-family: 'JetBrains Mono', monospace;
        }
        
        .copy-btn {
            opacity: 0;
            transition: opacity 0.2s;
        }
        
        .code-block:hover .copy-btn {
            opacity: 1;
        }
        
        .copied {
            background-color: #10b981 !important;
        }
    </style>
</head>
<body class="bg-gray-900 text-gray-100 min-h-screen">
    <div class="max-w-7xl mx-auto px-4 py-8">
        <!-- Header -->
        <header class="mb-12">
            <div class="flex items-center mb-4">
                <svg class="w-12 h-12 text-blue-500 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
                <div>
                    <h1 class="text-4xl font-bold text-white">${data.title}</h1>
                    <p class="text-gray-400 mt-2">${data.description}</p>
                </div>
            </div>
            <div class="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <p class="text-blue-300 text-sm">💡 Click any code example to copy it to your clipboard</p>
            </div>
        </header>

        <!-- Content -->
        ${data.sections.map(section => `
        <section class="mb-12">
            <h2 class="text-3xl font-bold text-white mb-6 flex items-center">
                <span class="w-2 h-8 bg-blue-500 mr-3 rounded"></span>
                ${section.name}
            </h2>
            
            <div class="space-y-4">
                ${section.commands.map((item, idx) => `
                <div class="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:border-blue-500/50 transition-all duration-200">
                    <div class="p-6">
                        <div class="flex items-start justify-between mb-4">
                            <div class="flex-1">
                                <h3 class="text-xl font-semibold text-white mb-2">
                                    <code class="text-blue-400">${item.cmd}</code>
                                </h3>
                                <p class="text-gray-400">${item.desc}</p>
                            </div>
                            <span class="text-xs font-mono text-gray-500 bg-gray-700 px-3 py-1 rounded">#${idx + 1}</span>
                        </div>
                        
                        <div class="relative code-block">
                            <button 
                                onclick="copyCode(this, ${idx})" 
                                class="copy-btn absolute top-2 right-2 bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm flex items-center gap-2 z-10"
                            >
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                                </svg>
                                Copy
                            </button>
                            <pre class="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto border border-gray-700" data-code="${Buffer.from(item.example).toString('base64')}"><code class="text-sm">${item.example.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>
                        </div>
                    </div>
                </div>
                `).join('')}
            </div>
        </section>
        `).join('')}

        <!-- Footer -->
        <footer class="mt-16 pt-8 border-t border-gray-800">
            <div class="text-center text-gray-400 text-sm">
                <p>PostgreSQL Documentation Helper | Generated with ❤️</p>
                <p class="mt-2">For more information, visit <a href="https://www.postgresql.org/docs/" class="text-blue-400 hover:text-blue-300">PostgreSQL Official Documentation</a></p>
            </div>
        </footer>
    </div>

    <script>
        function copyCode(button, index) {
            // Get the code from the data attribute
            const pre = button.nextElementSibling;
            const encodedCode = pre.getAttribute('data-code');
            const code = atob(encodedCode);
            
            navigator.clipboard.writeText(code).then(() => {
                const originalHTML = button.innerHTML;
                button.classList.add('copied');
                button.innerHTML = \`
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    Copied!
                \`;
                
                setTimeout(() => {
                    button.classList.remove('copied');
                    button.innerHTML = originalHTML;
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy:', err);
                alert('Failed to copy to clipboard');
            });
        }

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K to search (you can implement search functionality)
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                alert('Search functionality coming soon!');
            }
        });
    </script>
</body>
</html>`;

  return html;
}

function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    console.log(`
PostgreSQL CLI Documentation Generator

Usage:
  pgdoc <topic> [options]

Topics:
  psql-help         Command line options for psql
  psql-internal     Internal commands within psql shell
  advanced-topics   Advanced PostgreSQL features

Options:
  -o, --output      Output file (default: opens in browser)
  -h, --help        Show this help message

Examples:
  pgdoc psql-help
  pgdoc psql-internal
  pgdoc advanced-topics
  pgdoc psql-internal -o docs.html
  pgdoc psql-help --output psql-reference.html
    `);
    process.exit(0);
  }

  const topic = args[0];
  const outputIndex = args.indexOf('-o') !== -1 ? args.indexOf('-o') : args.indexOf('--output');
  const outputFile = outputIndex !== -1 ? args[outputIndex + 1] : null;

  const html = generateHTML(topic);

  if (outputFile) {
    fs.writeFileSync(outputFile, html);
    console.log(`✅ Documentation generated: ${outputFile}`);
  } else {
    const tempFile = path.join(process.cwd(), `psql-docs-${Date.now()}.html`);
    fs.writeFileSync(tempFile, html);
    console.log(`✅ Documentation generated: ${tempFile}`);
    
    // Try to open in browser
    const opener = process.platform === 'darwin' ? 'open' : 
                   process.platform === 'win32' ? 'start' : 'xdg-open';
    
    exec(`${opener} ${tempFile}`, (error) => {
      if (error) {
        console.log(`📄 Open this file in your browser: ${tempFile}`);
      }
    });
  }
}

main();