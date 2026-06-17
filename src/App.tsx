import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';

function App() {
    return (
        <HelmetProvider>
            <BrowserRouter>
                <div className="min-h-screen flex flex-col">
                    <Routes>
                        <Route path="/" element={<Home />} />
                    </Routes>
                </div>
            </BrowserRouter>
        </HelmetProvider>
    )
}

export default App
