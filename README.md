# BGames Stats API

REST API to manage board game match statistics, built with **Hono** and **Drizzle ORM**.

## 🚀 Tech Stack

- **[Hono](https://hono.dev/)**: Ultra-fast web framework for Node.js
- **[Drizzle ORM](https://orm.drizzle.team/)**: TypeScript-first ORM with excellent DX
- **[Better SQLite3](https://github.com/WiseLibs/better-sqlite3)**: Embedded SQLite database
- **[Zod](https://zod.dev/)**: TypeScript-first schema validation
- **TypeScript**: Static typing for better safety

## 📋 Features

- ✅ Game management
- ✅ Player management
- ✅ Match management (with per-player results)
- ✅ Entity relationships with optimized queries
- ✅ Data validation with Zod
- ✅ REST API with JSON responses
- ✅ Database migrations with Drizzle Kit

## 🏗️ Project Structure

```
bgames-stats/
├── src/
│   ├── core/
│   │   ├── db.ts              # Drizzle configuration
│   │   ├── schema.ts          # Centralized DB schemas
│   │   ├── migrate.ts         # Migration script
│   │   └── seed.ts            # Seed script with test data
│   ├── modules/
│   │   ├── games/             # Games module
│   │   │   ├── games.schema.ts
│   │   │   ├── games.repository.ts
│   │   │   ├── games.service.ts
│   │   │   └── games.routes.ts
│   │   ├── players/           # Players module
│   │   │   ├── players.schema.ts
│   │   │   ├── players.repository.ts
│   │   │   ├── players.service.ts
│   │   │   └── players.routes.ts
│   │   └── matches/           # Matches module
│   │       ├── matches.schema.ts
│   │       ├── matches.repository.ts
│   │       ├── matches.service.ts
│   │       └── matches.routes.ts
│   ├── app.ts                 # Hono app setup
│   └── index.ts               # Server entry point
├── drizzle.config.ts          # Drizzle Kit configuration
└── package.json
```

## 🛠️ Installation

```bash
# Install dependencies (use npm or pnpm)
npm install
# or
pnpm install

# Generate migrations from schema
npm run db:generate

# Run migrations (creates tables)
npm run db:migrate

# Seed the database with test data
npm run db:seed
```

> **pnpm Note**: If you're using pnpm, it will ask if you trust better-sqlite3 on first use. Answer "y".

## 🚀 Usage

### Development

```bash
# 1. Start LocalStack (local S3 for uploads)
docker compose up -d

# 2. Start dev server
pnpm dev
```

The server will be running at `http://localhost:3000`

LocalStack S3 will be at `http://localhost:4566`

### Production

```bash
pnpm build
pnpm start
```

## 📡 API Endpoints

### Health Check

```
GET /
```

### Games

```
GET    /games          # List all games
GET    /games/:id      # Get a game by ID
POST   /games          # Create a new game
```

**POST /games example:**

```json
{
  "name": "Wingspan",
  "weight": 2.45,
  "image": "https://example.com/wingspan.jpg"
}
```

### Players

```
GET    /players        # List all players
GET    /players/:id    # Get a player by ID
POST   /players        # Create a new player
```

**POST /players example:**

```json
{
  "alias": "John",
  "avatar": "https://example.com/avatar.jpg",
  "bggProfile": "https://boardgamegeek.com/user/john",
  "favoriteGameId": 1
}
```

### Matches

```
GET    /matches        # List all matches
GET    /matches/:id    # Get a match by ID
POST   /matches        # Create a new match
```

**POST /matches example:**

```json
{
  "gameId": 1,
  "matchDate": "2024-11-15",
  "players": [
    {
      "playerId": 1,
      "result": "win",
      "score": 85
    },
    {
      "playerId": 2,
      "result": "loss",
      "score": 72
    }
  ]
}
```

## 🗄️ Data Model

### Games

- `id`: INTEGER (auto-increment)
- `name`: TEXT (unique)
- `weight`: REAL (game complexity)
- `image`: TEXT (image URL)

### Players

- `id`: INTEGER (auto-increment)
- `alias`: TEXT (unique)
- `avatar`: TEXT (URL)
- `bgg_profile`: TEXT (BoardGameGeek profile)
- `favorite_game_id`: INTEGER (FK to games)

### Matches

- `id`: INTEGER (auto-increment)
- `game_id`: INTEGER (FK to games)
- `match_date`: TEXT (match date)

### Matches_Players (join table)

- `match_id`: INTEGER (FK to matches)
- `player_id`: INTEGER (FK to players)
- `result`: TEXT (enum: 'win', 'draw', 'loss')
- `score`: INTEGER

## 🔧 Available Scripts

```bash
pnpm dev           # Development mode with hot reload
pnpm build         # Compile TypeScript to JavaScript
pnpm start         # Run compiled version
pnpm db:generate   # Generate migrations from schema
pnpm db:migrate    # Apply migrations to DB
pnpm db:seed       # Seed the DB with test data
pnpm db:studio     # Open Drizzle Studio (UI to browse the DB)
```

## 🎨 Drizzle Studio

You can explore and edit your database visually using Drizzle Studio:

```bash
pnpm db:studio
```

This will open a web interface in your browser where you can view and edit data.

## 📝 Migration Notes

This project was migrated from Express + raw SQLite to Hono + Drizzle ORM, keeping the same functionality and data structure.

### Main changes:

- ✅ Express → Hono (better performance & DX)
- ✅ Raw SQL → Drizzle ORM (type-safety and better DX)
- ✅ Flat structure → Modular architecture by feature
- ✅ Manual validation → Zod schemas

## 📄 License

MIT
