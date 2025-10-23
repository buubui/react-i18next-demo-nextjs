# React i18next Demo

This demo showcases URL parameter-based locale detection using react-i18next with React Context for state management.

## Key Features

- **URL Parameter Detection**: Uses `?wv_locale=en` parameter instead of URL path routing
- **React Context**: Global locale state management
- **localStorage Persistence**: Maintains locale preference across navigation
- **Mock API**: Simulates fetching user locale from backend
- **Fallback Logic**: Handles unsupported locales gracefully

## Locale Detection Flow

1. **URL without locale**: `http://localhost:3000/page` → fetch from API → use detected locale
2. **URL with locale parameter**: `http://localhost:3000/page?wv_locale=en` → use `en`
3. **URL with unsupported locale**: `http://localhost:3000/page?wv_locale=es` → API fallback → use supported locale

## Installation & Setup

```bash
cd demo/react-i18next-demo
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the demo.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Homepage with demo features
│   ├── about/
│   │   └── page.tsx        # About page with implementation details
│   └── globals.css         # Global styles
├── components/
│   ├── I18nProvider.tsx    # i18n initialization and loading
│   ├── LanguageSwitcher.tsx # Language switching component
│   └── Navigation.tsx      # Navigation with locale persistence
├── contexts/
│   └── LocaleContext.tsx   # React Context for locale management
└── lib/
    └── i18n.ts             # react-i18next configuration

public/locales/
├── en/common.json          # English translations
└── ja/common.json          # Japanese translations
```

## Key Differences from next-intl

| Feature | react-i18next (This Demo) | next-intl |
|---------|---------------------------|-----------|
| URL Structure | Parameters (`?wv_locale=en`) | Path-based (`/en/page`) |
| State Management | React Context | Built-in Next.js |
| Routing | Manual detection | Automatic |
| Persistence | localStorage | Cookies |
| URL Changes | No structure changes | Changes URL structure |
| WebView Compatibility | High | May require updates |

## Testing the Demo

1. **Default Behavior**: Visit `http://localhost:3000` - should detect locale via mock API
2. **URL Parameter**: Visit `http://localhost:3000?wv_locale=ja` - should use Japanese
3. **Unsupported Locale**: Visit `http://localhost:3000?wv_locale=es` - should fallback via API
4. **Navigation**: Switch languages and navigate between pages - locale should persist
5. **Persistence**: Refresh page without URL parameter - should use localStorage value

## Technology Stack

- **Next.js 15** with App Router
- **react-i18next** for internationalization
- **TypeScript** for type safety
- **React Context** for state management
- **CSS-in-JS** with styled-jsx for styling

## Implementation Highlights

- Custom locale detection logic with URL parameter priority
- React Context provides global locale state
- localStorage persistence for navigation without parameters
- Mock API simulates real-world locale detection
- Error handling for unsupported locales
- TypeScript interfaces for type safety