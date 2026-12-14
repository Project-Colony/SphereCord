# SphereCord [<img src="/static/icon.png" width="225" align="right" alt="SphereCord">](https://github.com/Project-Colony/SphereCord)

[![Equicord](https://img.shields.io/badge/Equicord-grey?style=flat)](https://github.com/Equicord/Equicord)
[![Tests](https://github.com/Project-Colony/SphereCord/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/Project-Colony/SphereCord/actions/workflows/test.yml)
[![Discord](https://img.shields.io/discord/1173279886065029291.svg?color=768AD4&label=Discord&logo=discord&logoColor=white)](https://equicord.org/discord)

SphereCord is the desktop Discord client for **Project Colony** — a fork of
[Equibop](https://github.com/Equicord/Equibop) (itself based on
[Vesktop](https://github.com/Vencord/Vesktop)). It ships
[Equicord](https://github.com/Equicord/Equicord) preinstalled, plus the full set of
Colony color themes.

**Main features**:

- Equicord preinstalled (auto-updating)
- **52 Colony color themes bundled** — Catppuccin, Gruvbox, Nord, Dracula, Tokyonight,
  Rosé Pine, Kanagawa and more, auto-installed and synced from the Colony palette set
- Much more lightweight and faster than the official Discord app
- Linux Screenshare with sound & wayland
- Much better privacy, since Discord has no access to your system
- Global keybinds, including push to talk (see [Global Keybinds](#global-keybinds))

**Extra included changes**

- Tray Customization with voice detection and notification badges
- Command-line flags to toggle microphone and deafen status (Linux)
- Custom Arguments from [this PR](https://github.com/Equicord/Equibop/pull/46)

## SphereCord Arguments

> [!NOTE]
> These flags are inherited from Equibop/Vesktop. See the persistent-flags section below to apply them.

### Quick reference

| Flag                           | Description                                                       |
| ------------------------------ | ----------------------------------------------------------------- |
| `--ozone-platform=wayland`     | Force native Wayland                                              |
| `--ozone-platform=x11`         | Force XWayland                                                    |
| `--no-sandbox`                 | Disable Chromium sandbox (use with caution)                       |
| `--force_high_performance_gpu` | Prefer discrete GPU                                               |
| `--start-minimized`            | Launch minimized to tray                                          |
| `--toggle-mic`                 | Toggle mic (bind to shortcuts)                                    |
| `--toggle-deafen`              | Toggle deafen (bind to shortcuts)                                 |
| `--toggle-vad`                 | Toggle Voice Activity Detection (Voice Activity <-> Push To Talk) |

### Persistent flags

Add flags to `${XDG_CONFIG_HOME}/spherecord-flags.conf` — one per line, lines starting with `#` are comments.

## Installing

If a build is available on the [Releases](https://github.com/Project-Colony/SphereCord/releases)
page, grab it there. Otherwise **build from source** (see below) — the artifacts land
in `dist/`, and the **AppImage is the easiest way to just try it** (portable, no install,
any Linux distro):

```sh
# after building (see "Building from Source"):

# AppImage — portable, works on any distro, no install needed
chmod +x dist/SphereCord-*.AppImage
./dist/SphereCord-*.AppImage

# or install natively — Arch Linux
sudo pacman -U dist/spherecord-*.pacman
```

`.deb` and `.rpm` packages are produced too (for Debian/Ubuntu and Fedora).

## Global Keybinds

Configure them in the SphereCord settings, or from Discord's Keybinds and Voice & Video settings.

- **Windows, Linux (X11)**: Bind any keys or mouse buttons in the SphereCord keybind settings
- **macOS**: Same as above, but SphereCord needs the Accessibility permission
- **Linux (Wayland)**: Wayland doesn't let apps listen to global input. Enable global shortcuts in the SphereCord keybind settings and assign them in your system settings. This requires a desktop that supports the GlobalShortcuts portal, like GNOME or KDE

You can also trigger actions from other programs, for example your compositor's keybinds:

```sh
spherecord --run-shortcut toggleMute
# Append :down or :up to only press or release, e.g. for push to talk
spherecord --run-shortcut pushToTalk:down
spherecord --run-shortcut pushToTalk:up
```

For lower latency, send the same commands as lines to the socket at `$XDG_RUNTIME_DIR/spherecord.sock`:

```sh
echo "run-shortcut pushToTalk:down" | socat - UNIX-CONNECT:$XDG_RUNTIME_DIR/spherecord.sock
```

Run `spherecord --help` to see all actions.

## Building from Source

You need to have the following dependencies installed:

- [Git](https://git-scm.com/downloads)
- [Bun](https://bun.sh)

Packaging will create builds in the dist/ folder

```sh
git clone https://github.com/Project-Colony/SphereCord
cd SphereCord

# Install Dependencies
bun install

# Either run it without packaging
bun start

# Or package (will build packages for your OS)
bun package

# Or only the portable AppImage (easiest to just run, any distro)
bun package --linux AppImage

# Or only build the Linux Pacman package (Arch)
bun package --linux pacman

# Or package to a directory only
bun package:dir
```

## Building LibVesktop from Source

This is a small C++ helper library SphereCord uses on Linux to emit D-Bus events. By default, prebuilt binaries for x64 and arm64 are used.

If you want to build it from source:

1. Install build dependencies:
    - Debian/Ubuntu: `apt install build-essential python3 curl pkg-config libglib2.0-dev`
    - Fedora: `dnf install @c-development @development-tools python3 curl pkgconf-pkg-config glib2-devel`
2. Run `bun buildLibVesktop`
3. From now on, building SphereCord will use your own build
