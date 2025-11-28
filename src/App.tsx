import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AOCProposal from './pages/AOCProposal';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aoc" element={<AOCProposal />} />
      </Routes>
    </Router>
  );
}

export default App;
