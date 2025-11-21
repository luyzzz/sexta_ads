import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ModernLogin from "./components/ModernLogin";
import ModernCadastro from "./components/ModernCadastro";
import RentalDashboard from "./components/RentalDashboard";
import RentClothingPage from "./components/RentClothingPage"; // ← nova página importada
import "./App.css";
import AtivarConta from "./components/Sellers";
import Active from "./components/Active";
import AdminLogin from "./components/AdminLogin";
import AdminCadastro from "./components/AdminCadastro";
import AdminDashboard from "./components/AdminDashboard";

function App() {
    const [token, setToken] = useState(localStorage.getItem("token") || "");
    const [currentView, setCurrentView] = useState("login");

    const handleLogout = () => {
        setToken("");
        localStorage.removeItem("token");
        localStorage.removeItem("userEmail");
    };

    const switchToLogin = () => {
        setCurrentView("login");
    };

    const switchToCadastro = () => {
        setCurrentView("cadastros");
    };

    return (
        <Router>
            <Routes>
                {/* 🔐 Rota de login/cadastro */}
                {!token ? (
                    <>
                        <Route
                            path="/"
                            element={
                                currentView === "login" ? (
                                    <ModernLogin setToken={setToken} switchToCadastro={switchToCadastro} />
                                ) : (
                                    <ModernCadastro setToken={setToken} switchToLogin={switchToLogin} />
                                )
                            }
                        />
                        {/* Rotas de Admin (login e cadastro) */}
                        <Route
                            path="/admin"
                            element={
                                <AdminLogin
                                    setAdminToken={(t) => localStorage.setItem("adminToken", t)}
                                    switchToAdminCadastro={() => {
                                        window.location.href = "/admin/cadastro";
                                    }}
                                />
                            }
                        />
                        <Route
                            path="/admin/cadastro"
                            element={
                                <AdminCadastro
                                    setAdminToken={(t) => localStorage.setItem("adminToken", t)}
                                    switchToAdminLogin={() => {
                                        window.location.href = "/admin";
                                    }}
                                />
                            }
                        />
                        <Route
                            path="/admin/dashboard"
                            element={<AdminDashboard />}
                        />
                        <Route
                            path="/active"
                            element={<AtivarConta/>}
                        />

                        <Route
                            path="/active/get"
                            element={<AtivarConta/>}
                        />
                        <Route
                            path="/active/verify"
                            element={<Active/>}
                        />
                        {/* Redireciona qualquer outra rota para login se não tiver token */}
                        <Route path="*" element={<Navigate to="/" />} />
                    </>
                ) : (
                    <>
                        {/* 🏠 Dashboard principal */}
                        <Route
                            path="/dashboard"
                            element={<RentalDashboard token={token} onLogout={handleLogout} />}
                        />

                        {/* 👕 Nova página de aluguel de roupa */}
                        <Route
                            path="/alugar/:id"
                            element={<RentClothingPage token={token} onLogout={handleLogout} />}
                        />

                        {/* Se o usuário tentar acessar "/" redireciona pro dashboard */}
                        <Route path="*" element={<Navigate to="/dashboard" />} />
                    </>
                )}
            </Routes>
        </Router>
    );
}

export default App;
