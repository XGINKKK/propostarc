import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AOCProposal from './pages/AOCProposal';
import SevenSeasProposal from './pages/SevenSeasProposal';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aoc" element={<AOCProposal />} />
        <Route path="/sevenseas" element={<SevenSeasProposal />} />
      </Routes>
    </Router>
  );
}

export default App;
