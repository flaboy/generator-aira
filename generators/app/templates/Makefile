.PHONY: dev build run clean test

# 开发环境
dev:
	@echo "🚀 Starting development servers..."
	@make -j3 dev-backend dev-admin dev-front

dev-backend:
	@echo "📡 Starting backend server..."
	@cd src && go run main.go

dev-admin:
	@echo "🎨 Starting admin frontend..."
	@cd frontend/admin && npm run dev

dev-front:
	@echo "🌐 Starting front-end..."
	@cd frontend/front && npm run dev

# 构建
build:
	@echo "🔨 Building application..."
	@make build-backend build-frontend

build-backend:
	@echo "🔧 Building backend..."
	@cd src && go build -o ../target/<%= projectName %> main.go

build-frontend:
	@echo "🎨 Building frontend..."
	@cd frontend/admin && npm run build
	@cd frontend/front && npm run build

# 运行
run:
	@echo "🚀 Running application..."
	@./target/<%= projectName %>

# 清理
clean:
	@echo "🧹 Cleaning build artifacts..."
	@rm -rf target/
	@rm -rf frontend/admin/dist/
	@rm -rf frontend/front/.output/

# 测试
test:
	@echo "🧪 Running tests..."
	@cd src && go test ./...
	@cd frontend/admin && npm run test
	@cd frontend/front && npm run test

# 安装依赖
install:
	@echo "📦 Installing dependencies..."
	@cd src && go mod tidy
	@cd frontend/admin && npm install
	@cd frontend/front && npm install

# 代码检查
lint:
	@echo "🔍 Running linters..."
	@cd src && go fmt ./... && go vet ./...
	@cd frontend/admin && npm run lint
	@cd frontend/front && npm run lint

# Docker
docker-build:
	@echo "🐳 Building Docker image..."
	@docker build -t <%= projectName %> .

docker-run:
	@echo "🐳 Running Docker container..."
	@docker run -p 8080:8080 <%= projectName %>

# 帮助
help:
	@echo "Available commands:"
	@echo "  dev          - Start development servers"
	@echo "  build        - Build application"
	@echo "  run          - Run built application"
	@echo "  clean        - Clean build artifacts"
	@echo "  test         - Run tests"
	@echo "  install      - Install dependencies"
	@echo "  lint         - Run code linters"
	@echo "  docker-build - Build Docker image"
	@echo "  docker-run   - Run Docker container"
