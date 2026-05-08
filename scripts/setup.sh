#!/bin/bash

# Setup script for FlowForge development environment
# For macOS and Linux

set -e

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_ROOT"

echo "🚀 FlowForge Development Setup"
echo "================================"
echo ""

# Check prerequisites
echo "📋 Checking prerequisites..."
echo ""

check_command() {
    if command -v "$1" &> /dev/null; then
        echo "✅ $2"
        return 0
    else
        echo "❌ $2 - Not found"
        return 1
    fi
}

all_good=true

check_command "node" "Node.js" || all_good=false
check_command "pnpm" "pnpm" || all_good=false
check_command "docker" "Docker" || all_good=false
check_command "supabase" "Supabase CLI" || all_good=false

if [ "$all_good" = false ]; then
    echo ""
    echo "⚠️  Please install missing prerequisites"
    echo "See README.md for installation instructions"
    echo ""
    exit 1
fi

# Copy environment files
echo ""
echo "📝 Setting up environment files..."
echo ""

for envFile in ".env.local" ".env.development"; do
    if [ ! -f "$envFile" ]; then
        cp .env.example "$envFile"
        echo "✅ Created $envFile"
    else
        echo "✅ $envFile already exists"
    fi
done

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
echo ""

pnpm install

echo ""
echo "✅ Dependencies installed"

# Setup Supabase
echo ""
echo "🗄️  Setting up Supabase..."
echo ""

if supabase init --from-scratch 2>/dev/null; then
    echo "✅ Supabase initialized"
else
    echo "⚠️  Supabase setup skipped (may already be initialized)"
fi

# Summary
echo ""
echo "✨ Setup complete!"
echo ""
echo "To start development, run:"
echo "  pnpm dev"
echo ""
echo "To start individual services:"
echo "  pnpm dev:web      - Frontend"
echo "  pnpm dev:api      - Backend"
echo "  pnpm dev:workers  - Workers"
echo ""
echo "To start Docker services:"
echo "  docker compose up -d"
echo ""
