
if (typeof window.Auth === 'undefined') {
    window.Auth = {
        usersKey: 'registeredUsers',

        getUsers() {
            const data = localStorage.getItem(this.usersKey);
            return data ? JSON.parse(data) : [];
        },

        saveUsers(users) {
            localStorage.setItem(this.usersKey, JSON.stringify(users));
        },

        isEmailTaken(email) {
            const cleanEmail = email.trim().toLowerCase();
            return this.getUsers().some(user => user.email === cleanEmail);
        },

        register(name, email, password) {
            if (!name || !email || !password) {
                return { success: false, message: "Заполните все поля" };
            }

            const cleanEmail = email.trim().toLowerCase();

            if (this.isEmailTaken(cleanEmail)) {
                return { success: false, message: "Пользователь с таким email уже существует!" };
            }

            const users = this.getUsers();
            const newUser = { 
                name: name.trim(), 
                email: cleanEmail, 
                position: "Менеджер агентства",
                password: password 
            };

            users.push(newUser);
            this.saveUsers(users);

            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('user', JSON.stringify(newUser));

            return { success: true };
        },

        login(email, password) {
            const cleanEmail = email.trim().toLowerCase();
            const users = this.getUsers();
            const user = users.find(u => u.email === cleanEmail);

            if (user && user.password === password) {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('user', JSON.stringify(user));
                return true;
            }
            return false;
        },

        isLoggedIn() {
            return localStorage.getItem('isLoggedIn') === 'true';
        },

        logout() {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('user');
            window.location.href = 'login.html';
        },

        getUser() {
            return JSON.parse(localStorage.getItem('user'));
        }
    };
}

if (!window.Auth.isLoggedIn() && 
    !window.location.pathname.endsWith('login.html') && 
    !window.location.pathname.endsWith('register.html')) {
    window.location.href = 'login.html';
}