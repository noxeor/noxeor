# Noxeor Architecture v1.0

## Philosophy

Noxeor does not assume anything about the game being designed.

Cards, tiles, resources, units, boards, factions and mechanics are all defined by project data.

## Core Project Model

Project
├ Metadata
├ Components
├ Assets
├ Templates
├ Layouts
├ Variables
├ DesignPrinciples
└ Tags

## Components

A component is any game object.

Examples:

- Card
- Token
- Tile
- Unit
- Resource
- Hero
- Board Region

## Storage

IndexedDB

Reason:
- Offline support
- Asset storage
- Large project support

## Rendering

Single Page Application

Technology goals:

- Vanilla JavaScript
- Tailwind CSS
- IndexedDB
- Local-first
- Touch-first

## Design Constraint

No game-specific logic may exist in the platform core.
