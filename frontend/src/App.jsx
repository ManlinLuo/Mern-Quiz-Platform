import { Route, Routes } from 'react-router-dom';
import AdminLayout from './components/AdminLayout.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import AuthenticatedOnly from './components/AuthenticatedOnly.jsx';
import LeftSidebar from './components/LeftSidebar.jsx';
import PlayerLayout from './components/PlayerLayout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import TopBar from './components/TopBar.jsx';
import AdminHomePage from './pages/admin/AdminHomePage.jsx';
import ImportPage from './pages/admin/ImportPage.jsx';
import AdminLoginPage from './pages/admin/AdminLoginPage.jsx';
import QuestionFormPage from './pages/admin/QuestionFormPage.jsx';
import QuestionsPage from './pages/admin/QuestionsPage.jsx';
import HomePage from './pages/HomePage.jsx';
import HistoryPage from './pages/player/HistoryPage.jsx';
import LeaderboardPage from './pages/player/LeaderboardPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import LoginPage from './pages/player/LoginPage.jsx';
import CategorySelectPage from './pages/player/CategorySelectPage.jsx';
import QuizPage from './pages/player/QuizPage.jsx';
import QuizReadyPage from './pages/player/QuizReadyPage.jsx';
import PlayerDashboardPage from './pages/player/PlayerDashboardPage.jsx';
import RegisterPage from './pages/player/RegisterPage.jsx';
import ScorePage from './pages/player/ScorePage.jsx';

function App() {
  return (
    <div className="app">
      <TopBar />
      <div className="layout">
        <AuthenticatedOnly>
          <LeftSidebar />
        </AuthenticatedOnly>
        <div className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/admin"
              element={(
                <AdminRoute>
                  <AdminLayout>
                    <AdminHomePage />
                  </AdminLayout>
                </AdminRoute>
              )}
            />
            <Route
              path="/admin/questions"
              element={(
                <AdminRoute>
                  <AdminLayout>
                    <QuestionsPage />
                  </AdminLayout>
                </AdminRoute>
              )}
            />
            <Route
              path="/admin/questions/new"
              element={(
                <AdminRoute>
                  <AdminLayout>
                    <QuestionFormPage />
                  </AdminLayout>
                </AdminRoute>
              )}
            />
            <Route
              path="/admin/questions/:id/edit"
              element={(
                <AdminRoute>
                  <AdminLayout>
                    <QuestionFormPage />
                  </AdminLayout>
                </AdminRoute>
              )}
            />
            <Route
              path="/admin/import"
              element={(
                <AdminRoute>
                  <AdminLayout>
                    <ImportPage />
                  </AdminLayout>
                </AdminRoute>
              )}
            />
            <Route
              path="/player"
              element={(
                <ProtectedRoute>
                  <PlayerLayout>
                    <PlayerDashboardPage />
                  </PlayerLayout>
                </ProtectedRoute>
              )}
            />
            <Route
              path="/quiz"
              element={(
                <ProtectedRoute>
                  <PlayerLayout>
                    <CategorySelectPage />
                  </PlayerLayout>
                </ProtectedRoute>
              )}
            />
            <Route
              path="/quiz/play"
              element={(
                <ProtectedRoute>
                  <PlayerLayout>
                    <QuizPage />
                  </PlayerLayout>
                </ProtectedRoute>
              )}
            />
            <Route
              path="/quiz/ready"
              element={(
                <ProtectedRoute>
                  <PlayerLayout>
                    <QuizReadyPage />
                  </PlayerLayout>
                </ProtectedRoute>
              )}
            />
            <Route
              path="/quiz/score"
              element={(
                <ProtectedRoute>
                  <PlayerLayout>
                    <ScorePage />
                  </PlayerLayout>
                </ProtectedRoute>
              )}
            />
            <Route
              path="/history"
              element={(
                <ProtectedRoute>
                  <PlayerLayout>
                    <HistoryPage />
                  </PlayerLayout>
                </ProtectedRoute>
              )}
            />
            <Route
              path="/leaderboard"
              element={(
                <ProtectedRoute>
                  <PlayerLayout>
                    <LeaderboardPage />
                  </PlayerLayout>
                </ProtectedRoute>
              )}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
