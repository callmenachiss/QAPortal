import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { useEffect } from 'react';
import { initializeDefaultUser } from './utils/auth';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import Input from './pages/exercises/Input';
import Button from './pages/exercises/Button';
import Radio from './pages/exercises/Radio';
import Dropdown from './pages/exercises/Dropdown';
import Window from './pages/exercises/Window';
import Alert from './pages/exercises/Alert';
import Frame from './pages/exercises/Frame';
import DragDrop from './pages/exercises/DragDrop';
import Slider from './pages/exercises/Slider';
import Table from './pages/exercises/Table';
import Form from './pages/exercises/Form';
import Calendar from './pages/exercises/Calendar';
import FileUpload from './pages/exercises/FileUpload';

function App() {
  useEffect(() => {
    initializeDefaultUser();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exercises/input"
          element={
            <ProtectedRoute>
              <Input />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exercises/button"
          element={
            <ProtectedRoute>
              <Button />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exercises/radio"
          element={
            <ProtectedRoute>
              <Radio />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exercises/dropdown"
          element={
            <ProtectedRoute>
              <Dropdown />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exercises/window"
          element={
            <ProtectedRoute>
              <Window />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exercises/alert"
          element={
            <ProtectedRoute>
              <Alert />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exercises/frame"
          element={
            <ProtectedRoute>
              <Frame />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exercises/dragdrop"
          element={
            <ProtectedRoute>
              <DragDrop />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exercises/slider"
          element={
            <ProtectedRoute>
              <Slider />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exercises/table"
          element={
            <ProtectedRoute>
              <Table />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exercises/form"
          element={
            <ProtectedRoute>
              <Form />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exercises/calendar"
          element={
            <ProtectedRoute>
              <Calendar />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exercises/fileupload"
          element={
            <ProtectedRoute>
              <FileUpload />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
}

export default App;

