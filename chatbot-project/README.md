# Chatbot Project (React + Vite)

A frontend React application that provides a simple chatbot interface with real-time message rendering, loading states, and automatic scroll behavior.  
This project demonstrates core React patterns for state-driven UI, component composition, event handling, and async request workflows.

## Project Overview

The application allows a user to:

- Enter a message in a controlled input field
- Submit messages using either the Enter key or the Send button
- View user and assistant messages in a chat-style timeline
- Display a loading message while waiting for the assistant response
- Auto-scroll to the newest message as the conversation updates

The assistant response is fetched asynchronously through the `Chatbot` client from `supersimpledev`.

## Technical Stack

- **Framework:** React 19
- **Build Tool:** Vite 8
- **Language:** JavaScript (ES Modules, JSX)
- **Linting:** ESLint (flat config)
- **Runtime APIs:** Browser `crypto.randomUUID()` for message IDs

## Architecture

The UI is intentionally split into focused components:

- `App`: Owns global chat state (`chatMessages`) and orchestrates data flow
- `ChatInput`: Handles user input, send events, validation, and async request lifecycle
- `ChatMessages`: Renders conversation history and message-level presentation
- `useAutoScroll`: Custom hook that scrolls the message container to the latest item when chat data changes

This follows a unidirectional data flow:

1. User action triggers `sendMessage` in `ChatInput`
2. State is updated with user message + temporary loading message
3. Async assistant response resolves
4. State is updated with final assistant message
5. `ChatMessages` re-renders and `useAutoScroll` aligns the viewport to the latest message

## Key Implementation Details

- **Controlled input state** ensures predictable text entry behavior
- **Input validation** prevents empty and whitespace-only messages
- **In-flight request guard** prevents double-send race conditions
- **Loading placeholder** provides immediate feedback during async operations
- **Stable message IDs** support reliable React list rendering

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Run linter

```bash
npm run lint
```

## Current Scope

This project is focused on foundational frontend chat behavior and React component design.  
Future extensions can include persistent chat history, robust API error messaging, conversation storage, and end-to-end tests.

