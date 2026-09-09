#!/usr/bin/env bash
# Exit on error
set -o errexit

echo "==> Installing Python build dependencies..."
pip install --no-cache-dir --upgrade pip setuptools wheel

echo "==> Installing lightweight PyTorch CPU-only (<150MB)..."
pip install --no-cache-dir torch torchvision --index-url https://download.pytorch.org/whl/cpu

echo "==> Installing backend requirements..."
pip install --no-cache-dir -r backend/requirements.txt

echo "==> Build completed successfully!"
