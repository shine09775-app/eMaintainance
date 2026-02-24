# CPAC eMaintenance (Mobile Web)

React + TypeScript + Tailwind mobile-first app สำหรับงานภาคสนามโรงงานคอนกรีต

## Run

1. ติดตั้ง Node.js 18+
2. ติดตั้งแพ็กเกจ
```bash
npm install
```
3. รัน dev server
```bash
npm run dev
```
4. build production
```bash
npm run build
```

## Structure

```text
src/
  app/
    App.tsx
    router.tsx
  contexts/
    AppContext.tsx
  data/
    demo.ts
  services/
    ai.ts
  hooks/
    useUserProfile.ts
  utils/
    scope.ts
  components/
    ui/
    layout/
  pages/
    DashboardPage.tsx
    PlantPickerPage.tsx
    InspectCategoriesPage.tsx
    ChecklistPage.tsx
    CmListPage.tsx
    CalendarPlanPage.tsx
    PlantDetailPage.tsx
    ScanPage.tsx
    SettingsPage.tsx
```

## Mock / API Notes

- `src/data/demo.ts` คือ mock data หลักทั้งหมด
- `src/contexts/AppContext.tsx` คือจุดรวม state และ scope filter logic (ไม่มีการกระจาย hardcode หลายที่)
- `src/services/ai.ts`
  - `AI_ENABLED = false` default
  - `aiDraftCmDescription()` คืน mock response

## TODO for Real API

- TODO: เปลี่ยน data source ใน `src/contexts/AppContext.tsx` จาก seed เป็น async query
- TODO: แยก repository/service layer ต่อ endpoint จริง (plants, plans, cmTickets, checklist submit)
- TODO: เปลี่ยน `aiDraftCmDescription()` ให้เรียก backend adapter จริง
- TODO: เพิ่ม auth token และ refresh flow ใน context/auth layer
