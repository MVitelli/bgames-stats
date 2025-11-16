# Default target when running just 'make'
.DEFAULT_GOAL := help

# Phony targets (not actual files)
.PHONY: up down logs db-setup clean

# Docker services
up: ## Start LocalStack (S3 for development)
	docker compose up -d

down: ## Stop all services
	docker compose down

logs: ## View logs from Docker services
	docker compose logs -f

# Database operations
db-setup: ## Complete database setup (migrate + seed)
	@echo "📦 Setting up database..."
	@pnpm db:generate
	@pnpm db:migrate
	@pnpm db:seed
	@echo "✅ Database ready!"

# Cleanup
clean: ## Remove all generated files and containers
	@echo "🧹 Cleaning up..."
	docker compose down -v
	rm -rf node_modules dist *.db *.db-shm *.db-wal localstack drizzle
	@echo "✅ Clean complete!"


