set dotenv-load
set positional-arguments
set quiet

# Use Flatpak version if installed, otherwise native
zola := if `flatpak info org.getzola.zola >/dev/null 2>&1 && echo yes || true` == "yes" { "flatpak run org.getzola.zola" } else { "zola" }

# List recipes
default:
    @just --list

# Build the site
build *args: _banner _commit
    {{zola}} build "$@"

# Serve with live reload
serve *args: _banner _commit
    {{zola}} serve "$@"

# Try to build, check links
check *args: _banner _commit
    {{zola}} check "$@"

# Zola but with .env and bin detected (native or Flatpak)
zola *args: _banner _commit
    {{zola}} "$@"

# Update Ametrine submodule and its sub-submodules
update:
  echo "You're a bit early, check back later."

_banner:
  printf "   _             _       _          \n  /_\\  _ __  ___| |_ _ _(_)_ _  ___ \n / _ \\| \'  \\/ -_)  _| \'_| | \' \\/ -_)\n/_/ \\_\\_|_|_\\___|\\__|_| |_|_||_\\___|\n"

_commit:
  printf "Commit: "
  git rev-parse --short HEAD
  printf "\n"
