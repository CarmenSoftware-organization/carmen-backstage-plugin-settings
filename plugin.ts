import { lazy } from 'react';
import { Settings } from 'lucide-react';
import type { BackstagePlugin } from '@carmen/backstage-plugin-sdk';

/**
 * Settings plugin — ถอดออกได้โดยลบบรรทัดใน `src/plugins/registry.ts` · ปิดชั่วคราวได้ที่ /backstage/features
 * Uninstall: drop it from `src/plugins/registry.ts`. Deactivate: /backstage/features.
 */
const plugin: BackstagePlugin = {
  id: 'settings',
  name: 'Settings',
  version: '1.0.1',
  routes: [
    {
      path: '/backstage/configs',
      component: lazy(() => import('./pages/BackstageConfigManagement')),
      requiredPermission: 'backstage_config.read',
      feature: 'backstage_config',
    },
  ],
  nav: [
    { path: '/backstage/configs', labelKey: 'nav.backstageConfig', icon: Settings, permission: 'backstage_config.read', groupKey: 'navGroup.backstage', feature: 'backstage_config', order: 10 },
  ],
  features: [
    { key: 'backstage_config', labelKey: 'nav.backstageConfig', groupKey: 'navGroup.backstage', defaultState: 'active', order: 10 },
  ],
};

export default plugin;
