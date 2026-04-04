# Header Specification

## Overview
- **Target file:** `src/components/Header.tsx`
- **Interaction model:** static (fixed position, backdrop blur)

## DOM Structure
`<header>` fixed top, contains logo link and nav group (Docs link + Sign in button)

## Computed Styles

### Container (header)
- position: fixed
- top: 0, left: 0, right: 0
- padding: 16px 24px
- z-index: 10
- display: flex
- align-items: center
- justify-content: space-between
- background: rgba(255,255,255,0.95)
- backdrop-filter: blur(4px)

### Logo (a)
- font-size: 20px
- font-weight: 600
- letter-spacing: -0.5px (tracking-tight)
- color: black
- text: "here.now"
- href: "/"

### Nav group (div)
- display: flex
- align-items: center
- gap: 16px

### Docs link (a)
- font-size: 14px
- color: rgb(113, 113, 122) (zinc-500)
- hover: color changes to zinc-900
- href: "/docs"
- text: "Docs"

### Sign in button (button)
- background: rgb(9, 9, 11) (zinc-950)
- padding: 8px 16px
- font-size: 14px
- font-weight: 500
- color: white
- cursor: pointer
- text: "Sign in"

## Text Content
- Logo: "here.now"
- Nav: "Docs", "Sign in"
