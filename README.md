# 🐘 pgdoc - PostgreSQL Documentation Generator

> A beautiful, modern CLI tool that generates interactive HTML documentation for PostgreSQL commands with a sleek dark theme.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D12.0.0-brightgreen.svg)
![PostgreSQL](https://img.shields.io/badge/postgresql-all%20versions-336791.svg)

## ✨ Features

- 🎨 **Beautiful Dark Theme** - Modern UI with Tailwind CSS dark mode
- 📋 **One-Click Copy** - Copy any command example with a single click
- 🔍 **Comprehensive Coverage** - 120+ PostgreSQL commands with real-world examples
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🚀 **Fast & Lightweight** - Pure Node.js, no dependencies needed
- 💡 **Beginner Friendly** - Clear descriptions and copy-paste ready examples

## 📸 Screenshots

![Help](https://raw.githubusercontent.com/mchinnappan100/npmjs-images/main/pgdoc/pgdoc-2.png)
![Interal](https://raw.githubusercontent.com/mchinnappan100/npmjs-images/main/pgdoc/pgdoc-3.png)
![Advanced](https://raw.githubusercontent.com/mchinnappan100/npmjs-images/main/pgdoc/pgdoc-1.png)


## 📦 Installation

### Global Installation (Recommended)

```bash
npm install -g pgdoc-cli

```

```bash
# Clone the repository
git clone https://github.com/mchinnappan100/pgdoc-cli.git
cd pgdoc-cli

# Make executable
chmod +x pgdoc.js

# Install globally
npm link

# Now use it anywhere!
pgdoc --help
```

### Local Installation

```bash
# Clone the repository
git clone https://github.com/mchinnappan100/pgdoc-cli.git
cd pgdoc-cli

# Make executable
chmod +x pgdoc.js

# Run with node
node pgdoc.js --help
```

## 🚀 Quick Start

```bash
# Generate psql command line reference
pgdoc psql-help

# Generate internal psql commands reference
pgdoc psql-internal

# Generate advanced topics documentation
pgdoc advanced-topics

# Save to a specific file
pgdoc psql-internal -o postgres-reference.html
```

## 📚 Documentation Topics

### 1. **psql-help** - Command Line Options
Learn about all the command-line options available when launching psql:
- Connection options (-h, -p, -U, -d)
- Output format options (--csv, -H, -x)
- General options (-c, -f, -l)

```bash
pgdoc psql-help
```

### 2. **psql-internal** - Interactive Shell Commands
Comprehensive guide to commands available inside the psql shell:

#### Database Operations
- Creating, dropping, and altering databases
- Connecting to databases
- Listing databases

#### Schema & Tables
- Table creation and modification
- Column operations
- Viewing table structures

#### User Management
- Creating users and roles
- Granting and revoking permissions
- Managing user privileges

#### Indexing
- Creating various types of indexes (B-tree, GIN, partial, expression)
- Index maintenance and monitoring
- Performance optimization

#### Extensions
- Installing popular extensions (uuid-ossp, pg_trgm, PostGIS, hstore)
- Managing extensions
- Extension usage examples

#### Advanced Features
- **Foreign Keys & Constraints** - Referential integrity
- **Views & Materialized Views** - Data abstraction layers
- **Functions & Stored Procedures** - PL/pgSQL programming
- **Triggers** - Automatic actions on data changes
- **Sequences** - Auto-incrementing values
- **Full-Text Search** - Advanced text searching capabilities
- **JSON & JSONB** - Working with JSON data
- **Arrays** - Array data types and operations
- **Partitioning** - Table partitioning strategies
- **CTEs** - Common Table Expressions and recursive queries
- **Window Functions** - Advanced analytical queries

#### Backup & Restore
- pg_dump usage and options
- pg_restore techniques
- Database migration strategies

#### Monitoring & Maintenance
- Performance monitoring
- Table and index statistics
- Connection management
- Query optimization

```bash
pgdoc psql-internal
```

### 3. **advanced-topics** - Expert Level Features
Deep dive into advanced PostgreSQL capabilities:
- Replication and high availability
- Security and row-level policies
- Performance tuning and optimization
- Connection pooling and statistics

```bash
pgdoc advanced-topics
```

## 🎯 Usage Examples

### Basic Usage

```bash
# Generate and open in browser
pgdoc psql-help

# Save to custom file
pgdoc psql-internal -o my-postgres-guide.html

# Generate all documentation
pgdoc psql-help -o psql-cli.html
pgdoc psql-internal -o psql-commands.html
pgdoc advanced-topics -o psql-advanced.html
```

### Real-World Scenarios

#### For Beginners
```bash
# Start with command line basics
pgdoc psql-help

# Then learn internal commands
pgdoc psql-internal
```

#### For Developers
```bash
# Quick reference for daily work
pgdoc psql-internal -o quick-ref.html

# Keep it open in browser for easy access
```

#### For DBAs
```bash
# Complete reference guide
pgdoc psql-internal -o dba-guide.html
pgdoc advanced-topics -o performance-guide.html
```

## 📖 Command Categories

The documentation covers **15+ major categories** with **120+ commands**:

1. ✅ Database Operations
2. ✅ Schema & Table Management
3. ✅ User & Permission Control
4. ✅ Index Management
5. ✅ Extensions
6. ✅ Backup & Restore
7. ✅ Foreign Keys & Constraints
8. ✅ Views & Materialized Views
9. ✅ Functions & Stored Procedures
10. ✅ Triggers
11. ✅ Sequences
12. ✅ Full-Text Search
13. ✅ JSON/JSONB Operations
14. ✅ Array Operations
15. ✅ Table Partitioning
16. ✅ CTEs & Recursive Queries
17. ✅ Window Functions
18. ✅ Advanced Queries
19. ✅ Database Maintenance
20. ✅ Monitoring & Statistics
21. ✅ Import & Export
22. ✅ Replication & HA
23. ✅ Security & RLS
24. ✅ Performance Tuning

## 🎨 Features Showcase

### Interactive Code Examples
Every command includes a copy button that:
- ✨ Provides instant visual feedback
- 📋 Copies to clipboard with one click
- ✅ Shows "Copied!" confirmation
- 🎯 Handles complex multi-line SQL perfectly

### Beautiful Dark Theme
- 🌙 Easy on the eyes for long reading sessions
- 💎 Modern glassmorphism effects
- 🎨 Syntax-highlighted code blocks
- 📐 Clean, organized layout

### Responsive Design
- 💻 Perfect on desktop monitors
- 📱 Optimized for mobile devices
- 🖥️ Great on tablets
- 🔄 Adapts to any screen size

## 🛠️ Development

### Project Structure

```
pgdoc-cli/
├── pgdoc.js           # Main CLI script
├── package.json       # Package configuration
├── README.md          # This file
```

### Adding New Commands

Edit `pgdoc.js` and add commands to the appropriate section:

```javascript
{
  name: 'Your Section',
  commands: [
    { 
      cmd: 'COMMAND NAME', 
      desc: 'Description', 
      example: 'SQL example here' 
    }
  ]
}
```

### Customizing the Theme

The HTML template uses Tailwind CSS. Modify the color scheme in the `generateHTML()` function:

```javascript
// Change primary color from blue to purple
text-blue-400 → text-purple-400
bg-blue-500 → bg-purple-500
```

## 📋 Requirements

- Node.js >= 12.0.0
- No external dependencies required!
- Works on macOS, Linux, and Windows

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. 🍴 Fork the repository
2. 🌿 Create a feature branch (`git checkout -b feature/amazing-feature`)
3. ✍️ Commit your changes (`git commit -m 'Add some amazing feature'`)
4. 📤 Push to the branch (`git push origin feature/amazing-feature`)
5. 🎉 Open a Pull Request

### Ideas for Contributions
- Add more PostgreSQL commands
- Add search functionality
- Add command categorization filters
- Add bookmarking feature
- Add dark/light theme toggle
- Add export to PDF
- Add internationalization (i18n)

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with ❤️ for the PostgreSQL community
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Inspired by the need for better PostgreSQL documentation tools

## 📞 Support

- 🐛 **Issues**: [GitHub Issues](https://github.com/mchinnappan100/pgdoc-cli/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/mchinnappan100/pgdoc-cli/discussions)

## 🔗 Useful Links

- [PostgreSQL Official Documentation](https://www.postgresql.org/docs/)
- [PostgreSQL Tutorial](https://www.postgresqltutorial.com/)
- [PostgreSQL Wiki](https://wiki.postgresql.org/)

## ⭐ Star History

If you find this tool helpful, please consider giving it a star on GitHub!

---

**Made with 🐘 and ☕ by PostgreSQL enthusiasts**



### Command Line Options
![psql-help screenshot](https://via.placeholder.com/800x400/1f2937/3b82f6?text=psql-help+Documentation)

### Internal Commands
![psql-internal screenshot](https://via.placeholder.com/800x400/1f2937/3b82f6?text=psql-internal+Documentation)

### Advanced Topics
![advanced-topics screenshot](https://via.placeholder.com/800x400/1f2937/3b82f6?text=Advanced+Topics+Documentation)

## 🎓 Learning Path

Recommended order for learning PostgreSQL with pgdoc:

1. **Beginner** → Start with `pgdoc psql-help`
   - Learn command-line options
   - Understand connection parameters

2. **Intermediate** → Move to `pgdoc psql-internal`
   - Master database operations
   - Learn table and index management
   - Practice backup and restore

3. **Advanced** → Explore `pgdoc advanced-topics`
   - Study replication strategies
   - Optimize performance
   - Implement security best practices

## 💡 Tips & Tricks

- **Quick Reference**: Keep the HTML file open in a browser tab for instant access
- **Offline Use**: Generated HTML files work completely offline
- **Team Sharing**: Share generated HTML files with your team
- **Custom Builds**: Modify the tool to include your organization's specific commands
- **CI/CD**: Generate documentation as part of your deployment process

## 🔄 Changelog

### Version 1.0.0 (Current)
- ✨ Initial release
- 📚 120+ PostgreSQL commands
- 🎨 Beautiful dark theme
- 📋 One-click copy functionality
- 📱 Fully responsive design

---

**Happy PostgreSQL querying! 🐘✨**