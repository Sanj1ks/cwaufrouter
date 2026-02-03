import './App.css';
import { Routes, Route } from 'react-router-dom';
import PostsList from './pages/posts/PostsList';
import PostDetail from './pages/posts/PostDetail';
import Home from './pages/home/Home';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<PostsList />} />
        <Route path="/posts/:id" element={<PostDetail />} />
      </Routes>
    </div>
  );
}

export default App;