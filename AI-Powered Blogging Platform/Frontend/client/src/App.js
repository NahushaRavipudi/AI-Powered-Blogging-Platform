import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Editor from './components/Editor';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: 20 }}>
        <h1>AI Blog (MVP)</h1>
        <nav>
          <Link to="/">Editor</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Editor />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}