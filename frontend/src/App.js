
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Compenant/Views/Home';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;