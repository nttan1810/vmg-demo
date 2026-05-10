# Containers

This folder contains page-specific containers. Each container is organized in its own subfolder.

## Structure

Each page container should be in its own folder:

```
containers/
├── Home/
│   └── HomeContainer.tsx
├── About/
│   └── AboutContainer.tsx
└── Dashboard/
    └── DashboardContainer.tsx
```

## Usage

Import containers in your page files:

```tsx
import { HomeContainer } from '@/containers/Home/HomeContainer';

export default function Home() {
  return <HomeContainer />;
}
```

## Best Practices

- Each container folder can contain:
  - The main container component
  - Related components specific to that page
  - Types/interfaces specific to that container
  - Helper functions for that container
