import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { type CommentItem, initialMockComments } from '../entities/comment';
import { AnalyzePage } from '../pages/AnalyzePage';
import { DashboardPage } from '../pages/DashboardPage';
import { HistoryPage } from '../pages/HistoryPage';
import { LoginPage } from '../pages/LoginPage';
import { MainLayout } from './layouts/MainLayout';

export default function App() {
  const [comments, setComments] = useState<CommentItem[]>(initialMockComments);

  const handleAddComment = (newComment: CommentItem) => {
    setComments((prev) => [newComment, ...prev]);
  };

  const handleDeleteComment = (id: number) => {
    setComments((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashboardPage comments={comments} />} />
          <Route path="/analyze" element={<AnalyzePage onAddComment={handleAddComment} />} />
          <Route
            path="/history"
            element={<HistoryPage comments={comments} onDeleteComment={handleDeleteComment} />}
          />
          <Route path="/login" element={<LoginPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}