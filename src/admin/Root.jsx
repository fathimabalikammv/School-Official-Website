import { Route, Routes } from 'react-router-dom'
import {
  AccountPage,
  AdminApp,
  AdminHome,
  AdminMissing,
  AuditPage,
  FactsPage,
  InquiriesPage,
  RolesPage,
} from '../pages/Admin.jsx'
import { ContentEditor, ContentList, PreviewPage } from '../pages/Editor.jsx'
import { StaffProvider } from '../staff.jsx'

export default function AdminRoot() {
  return (
    <StaffProvider>
      <Routes>
        <Route element={<AdminApp />}>
          <Route index element={<AdminHome />} />
          <Route path="facts" element={<FactsPage />} />
          <Route path="inquiries" element={<InquiriesPage />} />
          <Route path="audit" element={<AuditPage />} />
          <Route path="account" element={<AccountPage />} />
          <Route path="roles" element={<RolesPage />} />
          <Route path="preview/:id/:locale" element={<PreviewPage />} />
          <Route path=":section/new" element={<ContentEditor />} />
          <Route path=":section/:id" element={<ContentEditor />} />
          <Route path=":section" element={<ContentList />} />
          <Route path="*" element={<AdminMissing />} />
        </Route>
      </Routes>
    </StaffProvider>
  )
}
