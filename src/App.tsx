import { Navigate, Route, Routes } from 'react-router-dom'
import { useApp } from './context/AppContext'
import MobileAppShell from './components/layout/MobileAppShell'
import BottomNav from './components/layout/BottomNav'
import OnboardingPage from './pages/OnboardingPage'
import HomePage from './pages/HomePage'
import ScanPage from './pages/ScanPage'
import InventoryPage from './pages/InventoryPage'
import ReportPage from './pages/ReportPage'
import PlannerPage from './pages/PlannerPage'
import GroceryListPage from './pages/GroceryListPage'
import RecipesPage from './pages/RecipesPage'
import RecipeDetailPage from './pages/RecipeDetailPage'
import ShoppingListPage from './pages/ShoppingListPage'
import CookingModePage from './pages/CookingModePage'

function ShellRoutes() {
  return (
    <MobileAppShell footer={<BottomNav />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/analytics" element={<ReportPage />} />
        <Route path="/report" element={<Navigate to="/analytics" replace />} />
        <Route path="/planner" element={<PlannerPage />} />
        <Route path="/grocery" element={<GroceryListPage />} />
        <Route path="/scan" element={<ScanPage />} />
        <Route path="/recipes" element={<RecipesPage />} />
        <Route path="/recipes/:id" element={<RecipeDetailPage />} />
        <Route path="/shopping" element={<ShoppingListPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MobileAppShell>
  )
}

export default function App() {
  const { profile } = useApp()

  if (!profile.onboardingComplete) {
    return (
      <Routes>
        <Route path="*" element={<OnboardingPage />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/cooking/:recipeId" element={<CookingModePage />} />
      <Route path="/cooking" element={<Navigate to="/cooking/r-beef-broccoli" replace />} />
      <Route path="/*" element={<ShellRoutes />} />
    </Routes>
  )
}
