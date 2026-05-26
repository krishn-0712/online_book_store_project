# AGENTS.md

## Cursor Cloud specific instructions

### Overview

This is a PostgreSQL-only bookstore database project. There is no application server, API, or frontend—just SQL scripts that create a schema, import data, and run analytical queries against PostgreSQL.

### Services

| Service | How to start |
|---------|-------------|
| PostgreSQL 16 | `sudo pg_ctlcluster 16 main start` |

### Database Setup

The database is `onlinebookstore`. Connect with:
```
sudo -u postgres psql -d onlinebookstore
```

### Key Caveats

- **XLSX to CSV conversion required**: The data files in `Excel Data/` are `.xlsx` format. Use `python3` with `openpyxl` to convert them to CSV before importing. The converted CSVs are placed in `/workspace/csv_data/`.
- **Date format**: The Orders CSV uses DD-MM-YYYY format. The database has `SET datestyle = 'DMY'` configured at the database level (`ALTER DATABASE onlinebookstore SET datestyle = 'DMY'`).
- **Import paths**: The `SQL Queries/import_data.sql` file has hardcoded Windows paths. Use `\COPY` with local paths instead of `COPY` (which requires superuser file access).
- **No linting/testing frameworks**: This project has no automated tests or linters. Validation is done by running the SQL queries in `SQL Queries/queries.sql` and verifying they return results.
- **Non-standard query file**: `SQL Queries/queries.sql` contains emoji characters (🔹, 🔸) as section headers which are not valid SQL. Run individual queries from it, not the whole file directly.

### Running Queries

All queries from the project can be run directly:
```bash
sudo -u postgres psql -d onlinebookstore -c "SELECT * FROM books WHERE genre = 'Fiction';"
```

Or interactively:
```bash
sudo -u postgres psql -d onlinebookstore
```
