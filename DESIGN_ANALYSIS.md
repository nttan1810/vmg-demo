# Design Analysis - VMG CRM System

## Pages Identified

| Page Name | HTML File | Description |
|-----------|-----------|-------------|
| **Quản lý Leads** | `b336ee15efe942eca649b02e9210a543.html` | Leads management with search, filters, data table |
| **Chi tiết Leads** | `38d0387d16364e17a651b3828c98b7c2.html` | Lead detail page with profile, timeline, attachments |
| **Tạo Leads Mới** | _To be created_ | Form layout similar to detail page |
| **Marketing Automation** | `9cc60c682e234b3c84a8ae6428b1fbad.html` | Campaign cards, stats, progress bars |
| **Danh sách Học bổng** | `07fb57d6b9b549198eafad51171cae4a.html` | Scholarship recommendations with AI |
| **XKLĐ Orders** | `4539c28d8b704e1aab3aee21a110db07.html` | Labor export orders table |

## Reusable Components

### 1. Layout Components
- **Header** - Sticky top navigation with search, notifications, user menu
- **Sidebar** - Collapsible left navigation (64px collapsed)
- **Breadcrumb** - Page navigation trail
- **Container** - Max-width wrapper for content

### 2. Data Display
- **Table** - Sortable, filterable, paginated data table
- **StatCard** - Metric cards with icon, number, trend
- **DataCard** - General purpose card with content
- **Timeline** - Vertical activity timeline
- **StatusBadge** - Color-coded status indicators

### 3. Form Components
- **Input** - Text input with icon support
- **Select** - Dropdown select menu
- **Textarea** - Multi-line text input
- **DatePicker** - Date selection input
- **SearchBar** - Search input with filter button

### 4. UI Elements
- **Button** - Primary, secondary, icon variants
- **Modal** - Dialog/popup overlay
- **Pagination** - Page navigation controls
- **Tabs** - Tab navigation component
- **ProgressBar** - Progress indicator with percentage

### 5. Specialized Components
- **LeadProfileCard** - Lead contact information card
- **CampaignCard** - Marketing campaign display
- **ScholarshipCard** - Scholarship recommendation card
- **ActivityItem** - Timeline activity entry

## Design System

### Colors
```js
{
  primary: '#137fec',
  background: {
    light: '#f6f7f8',
    dark: '#101922'
  },
  surface: {
    light: '#ffffff',
    dark: '#1a2632'
  },
  text: {
    primary: '#0d141b',
    secondary: '#4c739a'
  },
  status: {
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6'
  }
}
```

### Typography
- **Fonts**: Inter, Lexend
- **Sizes**: xs(12px), sm(14px), base(16px), lg(18px), xl(20px)
- **Weights**: 400, 500, 600, 700, 900

### Icons
- **Library**: Material Symbols Outlined
- **Common Icons**: menu, dashboard, add, edit, delete, search, person, calendar

### Spacing
- **Gap**: 1-12 (0.25rem - 3rem)
- **Padding**: 2-8 (0.5rem - 2rem)
- **Rounded**: DEFAULT(4px), lg(8px), xl(12px), full(9999px)

## Layout Pattern

```
┌─────────────────────────────────────────────┐
│ Header (sticky, z-50)                       │
│ Logo | Search | Notifications | User        │
├──────┬──────────────────────────────────────┤
│      │ Breadcrumb                           │
│ Side │──────────────────────────────────────│
│ bar  │ Page Header with Actions             │
│      │──────────────────────────────────────│
│ Nav  │ Stats Cards (4-column grid)          │
│      │──────────────────────────────────────│
│ Menu │ Filters / Search Bar                 │
│      │──────────────────────────────────────│
│      │ Data Table / Cards                   │
│      │ Pagination                           │
└──────┴──────────────────────────────────────┘
```

## Next Steps

1. Set up design tokens in Tailwind config
2. Create base layout components (Header, Sidebar)
3. Build reusable UI components library
4. Implement page containers for each target page
5. Add Material Symbols icon library
