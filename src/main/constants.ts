/*
 * Vesktop, a desktop app aiming to give you a snappier Discord Experience
 * Copyright (c) 2025 Vendicated and Vesktop contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { existsSync, mkdirSync, rmSync } from "fs";
import { tmpdir, userInfo } from "os";
import { join } from "path";

import { app } from "electron";

import { CommandLine } from "./cli";

export const DATA_DIR = process.env.EQUICORD_USER_DATA_DIR || app.getPath("userData");

// Written by "Reset SphereCord". Our data is deleted here on the next start, before anything uses it
export const RESET_MARKER_FILE = join(DATA_DIR, ".reset-pending");
if (existsSync(RESET_MARKER_FILE)) {
    try {
        for (const entry of ["sessionData", "settings", "themes", "userAssets", "settings.json", "state.json"]) {
            rmSync(join(DATA_DIR, entry), { recursive: true, force: true, maxRetries: 5 });
        }
        rmSync(RESET_MARKER_FILE);
    } catch (err) {
        console.error("Failed to reset SphereCord data:", err);
    }
}

mkdirSync(DATA_DIR, { recursive: true });

export const SESSION_DATA_DIR = join(DATA_DIR, "sessionData");
app.setPath("sessionData", SESSION_DATA_DIR);

export const VENCORD_SETTINGS_DIR = join(DATA_DIR, "settings");
mkdirSync(VENCORD_SETTINGS_DIR, { recursive: true });
export const VENCORD_QUICKCSS_FILE = join(VENCORD_SETTINGS_DIR, "quickCss.css");
export const VENCORD_SETTINGS_FILE = join(VENCORD_SETTINGS_DIR, "settings.json");
export const VENCORD_THEMES_DIR = join(DATA_DIR, "themes");

// Equicord decides which patches to apply from the Equibop version, and our own version is ahead of it.
// Set this to the Equibop release we are synced with, on every sync and never without one: from 3.3.7 on,
// Equicord applies the Equibop patches itself and calls VesktopPatchGlobals functions that must exist here.
export const EQUIBOP_VERSION = "3.3.6";

export const USER_AGENT = `SphereCord/${app.getVersion()} (https://github.com/Project-Colony/SphereCord)`;

// dimensions shamelessly stolen from Discord Desktop :3
export const MIN_WIDTH = 940;
export const MIN_HEIGHT = 500;
export const DEFAULT_WIDTH = 1280;
export const DEFAULT_HEIGHT = 720;

export const DISCORD_HOSTNAMES = ["discord.com", "canary.discord.com", "ptb.discord.com"];

const VersionString = `AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${process.versions.chrome.split(".")[0]}.0.0.0 Safari/537.36`;
const BrowserUserAgents = {
    darwin: `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) ${VersionString}`,
    linux: `Mozilla/5.0 (X11; Linux x86_64) ${VersionString}`,
    windows: `Mozilla/5.0 (Windows NT 10.0; Win64; x64) ${VersionString}`
};

export const BrowserUserAgent =
    CommandLine.values["user-agent"] ||
    BrowserUserAgents[CommandLine.values["user-agent-os"] || process.platform] ||
    BrowserUserAgents.windows;

export const enum MessageBoxChoice {
    Default,
    Cancel
}

export const IS_FLATPAK = process.env.FLATPAK_ID !== undefined;
export const isLinux = process.platform === "linux";

export const IS_WAYLAND =
    process.platform === "linux" && (process.env.XDG_SESSION_TYPE === "wayland" || !!process.env.WAYLAND_DISPLAY);

function getSocketPath() {
    if (process.platform === "win32") return `\\\\.\\pipe\\spherecord-${userInfo().username}`;

    const { XDG_RUNTIME_DIR, FLATPAK_ID } = process.env;
    if (!XDG_RUNTIME_DIR) return join(tmpdir(), `spherecord-${userInfo().uid}.sock`);

    // Only $XDG_RUNTIME_DIR/app/$FLATPAK_ID is shared with the host
    return FLATPAK_ID
        ? join(XDG_RUNTIME_DIR, "app", FLATPAK_ID, "spherecord.sock")
        : join(XDG_RUNTIME_DIR, "spherecord.sock");
}

export const SOCKET_PATH = getSocketPath();
