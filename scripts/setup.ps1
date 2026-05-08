# PowerShell setup script for Windows developers

param(
    [switch]$SkipDocker = $false,
    [switch]$SkipSupabase = $false
)

$ErrorActionPreference = "Stop"

Write-Host "🚀 FlowForge Development Setup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check prerequisites
Write-Host "📋 Checking prerequisites..." -ForegroundColor Yellow
Write-Host ""

$checks = @(
    @{ Name = "Node.js"; Command = "node --version" },
    @{ Name = "pnpm"; Command = "pnpm --version" },
    @{ Name = "Docker"; Command = "docker --version"; Required = !$SkipDocker },
    @{ Name = "Supabase CLI"; Command = "supabase --version"; Required = !$SkipSupabase }
)

$allGood = $true

foreach ($check in $checks) {
    try {
        & $check.Command | Out-Null
        Write-Host "✅ $($check.Name)" -ForegroundColor Green
    }
    catch {
        if ($check.Required) {
            Write-Host "❌ $($check.Name) - Not found" -ForegroundColor Red
            $allGood = $false
        }
        else {
            Write-Host "⚠️  $($check.Name) - Not found (optional)" -ForegroundColor Yellow
        }
    }
}

if (!$allGood) {
    Write-Host ""
    Write-Host "⚠️  Please install missing prerequisites" -ForegroundColor Red
    Write-Host "See README.md for installation instructions" -ForegroundColor Yellow
    Write-Host ""
    exit 1
}

# Copy environment files
Write-Host ""
Write-Host "📝 Setting up environment files..." -ForegroundColor Yellow
Write-Host ""

$envFiles = @(".env.local", ".env.development")

foreach ($envFile in $envFiles) {
    $examplePath = Join-Path $PSScriptRoot "..\\.env.example"
    $targetPath = Join-Path $PSScriptRoot "..\$envFile"

    if (!(Test-Path $targetPath)) {
        Copy-Item $examplePath $targetPath
        Write-Host "✅ Created $envFile" -ForegroundColor Green
    }
    else {
        Write-Host "✅ $envFile already exists" -ForegroundColor Green
    }
}

# Install dependencies
Write-Host ""
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
Write-Host ""

try {
    pnpm install
    Write-Host ""
    Write-Host "✅ Dependencies installed" -ForegroundColor Green
}
catch {
    Write-Host ""
    Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

# Setup Supabase
if (!$SkipSupabase) {
    Write-Host ""
    Write-Host "🗄️  Setting up Supabase..." -ForegroundColor Yellow
    Write-Host ""

    try {
        supabase init --from-scratch 2>$null | Out-Null
        Write-Host "✅ Supabase initialized" -ForegroundColor Green
    }
    catch {
        Write-Host "⚠️  Supabase setup skipped (may already be initialized)" -ForegroundColor Yellow
    }
}

# Summary
Write-Host ""
Write-Host "✨ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "To start development, run:" -ForegroundColor Cyan
Write-Host "  pnpm dev" -ForegroundColor White
Write-Host ""
Write-Host "To start individual services:" -ForegroundColor Cyan
Write-Host "  pnpm dev:web      - Frontend" -ForegroundColor White
Write-Host "  pnpm dev:api      - Backend" -ForegroundColor White
Write-Host "  pnpm dev:workers  - Workers" -ForegroundColor White
Write-Host ""
Write-Host "To start Docker services:" -ForegroundColor Cyan
Write-Host "  docker compose up -d" -ForegroundColor White
Write-Host ""
