import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../entities/auth';
import { type CommentItem, initialMockComments } from '../entities/comment';
import { AnalyzePage } from '../pages/AnalyzePage';
import { DashboardPage } from '../pages/DashboardPage';
import { HistoryPage } from '../pages/HistoryPage';
import { LoginPage } from '../pages/LoginPage';
import { MainLayout } from './layouts/MainLayout';
import { ProtectedRoute } from './ProtectedRoute';

export default function App() {
  const [comments, setComments] = useState<CommentItem[]>(initialMockComments);

  const handleAddComment = (newComment: CommentItem) => {
    setComments((prev) => [newComment, ...prev]);
  };

  const handleDeleteComment = (id: number) => {
    setComments((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<DashboardPage comments={comments} />} />
              <Route path="/analyze" element={<AnalyzePage onAddComment={handleAddComment} />} />
              <Route
                path="/history"
                element={<HistoryPage comments={comments} onDeleteComment={handleDeleteComment} />}
              />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}