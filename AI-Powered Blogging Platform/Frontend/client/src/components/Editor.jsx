import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import api, { setAuthToken } from '../api';

// For MVP: set an auth token manually (replace with real auth)
setAuthToken(localStorage.getItem('token') || '');

export default function Editor() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('## Start writing in Markdown...');
  const [suggestion, setSuggestion] = useState('');
  const [loading, setLoading] = useState(false);

  const getSuggestion = async (type = 'expand') => {
    setLoading(true);
    try {
      const res = await api.post('/ai/suggest', { draft: content, type, prompt: title });
      setSuggestion(res.data.suggestion || '');
    } catch (err) {
      alert('AI request failed: ' + (err?.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  const insertSuggestion = () => {
    setContent(c => c + '\n\n' + suggestion);
    setSuggestion('');
  };

  return (
    <div style={{ display: 'flex', gap: 20 }}>
      <div style={{ flex: 1 }}>
        <input placeholder="Post title" value={title} onChange={(e)=>setTitle(e.target.value)} style={{ width: '100%', fontSize: 20, marginBottom: 10 }}/>
        <textarea value={content} onChange={(e)=>setContent(e.target.value)} style={{ width: '100%', height: 400 }} />
        <div style={{ marginTop: 10 }}>
          <button onClick={() => getSuggestion('title')} disabled={loading}>Suggest Title</button>
          <button onClick={() => getSuggestion('expand')} disabled={loading}>Expand Draft</button>
          <button onClick={() => getSuggestion('seo')} disabled={loading}>SEO Meta</button>
        </div>
        {suggestion && (
          <div style={{ marginTop: 10, border: '1px solid #ddd', padding: 10 }}>
            <h4>Suggestion</h4>
            <ReactMarkdown>{suggestion}</ReactMarkdown>
            <div style={{ marginTop: 8 }}>
              <button onClick={insertSuggestion}>Insert into draft</button>
              <button onClick={()=>setSuggestion('')}>Dismiss</button>
            </div>
          </div>
        )}
      </div>

      <aside style={{ width: 360 }}>
        <h3>Preview</h3>
        <div style={{ border: '1px solid #eee', padding: 10, height: 450, overflow: 'auto' }}>
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
        <div style={{ marginTop: 12 }}>
          <h4>Analytics / SEO</h4>
          <p>Views and SEO fields are stored on the backend. Integrate Google Analytics or Plausible by adding the provider script to public/index.html and sending events on publish/read.</p>
        </div>
      </aside>
    </div>
  );
}