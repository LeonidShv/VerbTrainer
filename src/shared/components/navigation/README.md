# Navigation Component

Responsive navigation with device-aware behavior.

## Behavior

### Desktop (> 768px)
- Menu **expanded** by default
- First menu group **open** by default
- User can toggle collapse state
- Menu stays **fixed in place**

### Mobile (< 768px)
- Menu **collapsed** by default (shows only logo "D")
- Menu groups **closed** by default
- User can toggle expand state
- Menu opens as **overlay** (z-index: 999)
- Does **not shift page content**

### User Preference
- Toggle state overrides device defaults
- Persists until page reload

## Known Issues & Fixes

### Mobile Popover Bug
When collapsed menu group is clicked, popover closes/reopens on Element Plus.

**Fix:** Menu item group remounts when route changes using computed key:
```vue
:key="getMenuKey() || group.index"
```

This forces Vue to recreate the component and reset Element Plus internal state.

## Files
- `VNavigation.vue` - Main container, collapse state management
- `VMenu.vue` - Menu rendering, responsive logic
- `VMenuToggle.vue` - Toggle button component
