// app.ts

// Gerenciamento do Formulário de Cadastro
const registerForm = document.getElementById('registerForm') as HTMLFormElement;

if (registerForm) {
    registerForm.addEventListener('submit', (e: Event) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('name') as HTMLInputElement;
        const emailInput = document.getElementById('email') as HTMLInputElement;

        // Simulação de lógica profissional: validação e feedback
        if (nameInput.value && emailInput.value) {
            alert(`Uai, que bom ter você aqui, ${nameInput.value.split(' ')[0]}! Enviamos um café virtual para o seu e-mail.`);
            registerForm.reset();
        }
    });
}

// Efeito de transparência no Header ao rolar
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header') as HTMLElement;
    if (window.scrollY > 50) {
        header.style.padding = '10px 0';
    } else {
        header.style.padding = '20px 0';
    }
});