import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Layout from './Layout'; // Импортируем новый компонент-шаблон
import NoteList from './components/NoteList';
import NoteCreate from './components/NoteCreate';
import NoteDetail from './components/NoteDetail';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/notes" element={<NoteList />} />
                    <Route path="/notes/create" element={<NoteCreate />} />
                    <Route path="/notes/:id" element={<NoteDetail />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;