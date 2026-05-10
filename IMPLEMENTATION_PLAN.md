# Implementation Plan

## Phase 1: Foundation Setup

### 1.1 Configure Design System
- [ ] Update Tailwind config with color palette
- [ ] Add Inter and Lexend fonts
- [ ] Set up Material Symbols icons
- [ ] Configure dark mode

### 1.2 Create Base Layout
- [ ] Header component
- [ ] Sidebar component
- [ ] Breadcrumb component
- [ ] Main layout wrapper
- [ ] Container component

## Phase 2: UI Component Library

### 2.1 Data Display Components
- [ ] Table (with sort, filter, pagination)
- [ ] StatCard
- [ ] DataCard
- [ ] Timeline
- [ ] StatusBadge
- [ ] Pagination

### 2.2 Form Components
- [ ] Input (with icon variants)
- [ ] Select dropdown
- [ ] Textarea
- [ ] DatePicker
- [ ] SearchBar
- [ ] Button (primary, secondary, icon)

### 2.3 Overlay Components
- [ ] Modal/Dialog
- [ ] Tabs

## Phase 3: Page Implementation

### 3.1 Quản lý Leads (Lead Management)
**Reference**: `b336ee15efe942eca649b02e9210a543.html`

Components needed:
- SearchBar with filters
- StatCard grid (4 cards)
- Data Table with leads
- StatusBadge for lead status
- Pagination

Container: `containers/LeadManagement/LeadManagementContainer.tsx`

### 3.2 Chi tiết Leads (Lead Details)
**Reference**: `38d0387d16364e17a651b3828c98b7c2.html`

Components needed:
- Lead profile card
- Contact information display
- Activity timeline
- File attachments list
- Action buttons

Container: `containers/LeadDetails/LeadDetailsContainer.tsx`

### 3.3 Tạo Leads Mới (Create New Lead)
**New Page** - Form layout

Components needed:
- Multi-step form or single form
- Input fields for lead info
- Select dropdowns (source, status)
- Textarea for notes
- Submit/Cancel buttons

Container: `containers/CreateLead/CreateLeadContainer.tsx`

### 3.4 Cấu hình Marketing Automation
**Reference**: `9cc60c682e234b3c84a8ae6428b1fbad.html`

Components needed:
- Campaign cards grid
- StatCard for metrics
- Tabs for different views
- ProgressBar for campaign status
- Action buttons

Container: `containers/MarketingAutomation/MarketingAutomationContainer.tsx`

### 3.5 Public Portal: Danh sách Học bổng
**Reference**: `07fb57d6b9b549198eafad51171cae4a.html`

Components needed:
- Student profile summary
- AI recommendation panel
- Scholarship cards grid
- Filter/search controls
- Apply button

Container: `containers/ScholarshipList/ScholarshipListContainer.tsx`

### 3.6 Public Portal: Danh sách Đơn hàng XKLĐ
**Reference**: `4539c28d8b704e1aab3aee21a110db07.html`

Components needed:
- Stats cards
- Filter controls
- Orders data table
- Status badges
- Pagination

Container: `containers/LaborExportOrders/LaborExportOrdersContainer.tsx`

## Phase 4: State Management

### 4.1 Zustand Stores
- [ ] Lead store (CRUD operations)
- [ ] User/Auth store
- [ ] UI state store (sidebar, modals)
- [ ] Filter store (for tables)

## Phase 5: Integration & Polish

### 5.1 API Integration
- [ ] Set up API client
- [ ] Connect pages to real data
- [ ] Error handling
- [ ] Loading states

### 5.2 Polish
- [ ] Responsive design testing
- [ ] Dark mode testing
- [ ] Accessibility improvements
- [ ] Performance optimization

## File Structure

```
demo/
├── app/
│   ├── leads/
│   │   ├── page.tsx (Quản lý Leads)
│   │   ├── [id]/page.tsx (Chi tiết Leads)
│   │   └── new/page.tsx (Tạo Leads Mới)
│   ├── marketing-automation/
│   │   └── page.tsx
│   └── portal/
│       ├── scholarships/page.tsx
│       └── labor-export-orders/page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Breadcrumb.tsx
│   │   └── Container.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Table.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── Pagination.tsx
│   │   └── ...
│   └── domain/
│       ├── LeadProfileCard.tsx
│       ├── CampaignCard.tsx
│       ├── ScholarshipCard.tsx
│       └── ...
├── containers/
│   ├── LeadManagement/
│   ├── LeadDetails/
│   ├── CreateLead/
│   ├── MarketingAutomation/
│   ├── ScholarshipList/
│   └── LaborExportOrders/
├── store/
│   ├── leadStore.ts
│   ├── authStore.ts
│   └── uiStore.ts
└── lib/
    ├── api.ts
    └── utils.ts
```
