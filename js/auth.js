
document.addEventListener('DOMContentLoaded', function() {
    const isLoginPage = window.location.pathname.includes('index.html') ||
                        window.location.pathname === '/' ||
                        window.location.pathname.endsWith('/');
    
    const logado = localStorage.getItem('logado');
    if (!isLoginPage && logado !== 'true') {
        window.location.href = 'index.html';
    }
    if (isLoginPage && logado === 'true') {
        window.location.href = 'dashboard.html';
    }
});

function fazerLogout() {
    localStorage.removeItem('logado');
    window.location.href = 'index.html';
}

function estaLogado() {
    return localStorage.getItem('logado') === 'true';
}

function protegerPagina() {
    if (!estaLogado()) {
        window.location.href = 'index.html';
        return false;
    }
    return true;
}