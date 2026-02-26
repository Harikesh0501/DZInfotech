import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import FormPage from './pages/FormPage';
import TablePage from './pages/TablePage';
import { LayoutDashboard, FileText } from 'lucide-react';

const queryClient = new QueryClient();

const Navigation = () => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bg-white shadow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <div className="flex-shrink-0 flex items-center">
                            <span className="text-xl font-bold text-slate-800">Admin Panel</span>
                        </div>
                        <div className="hidden sm:-my-px sm:ml-6 sm:flex sm:space-x-8">
                            <Link
                                to="/"
                                className={`${isActive('/') ? 'border-sky-500 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
                            >
                                <FileText className="mr-2 h-4 w-4" /> Form Submission
                            </Link>
                            <Link
                                to="/table"
                                className={`${isActive('/table') ? 'border-sky-500 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors`}
                            >
                                <LayoutDashboard className="mr-2 h-4 w-4" /> Submissions Table
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <div className="min-h-screen bg-slate-50 font-sans">
                    <Navigation />
                    <div className="py-10">
                        <main>
                            <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                                <Routes>
                                    <Route path="/" element={<FormPage />} />
                                    <Route path="/table" element={<TablePage />} />
                                </Routes>
                            </div>
                        </main>
                    </div>
                </div>
            </BrowserRouter>
        </QueryClientProvider>
    );
}

export default App;
