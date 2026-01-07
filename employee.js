const employees = [];

const register = (name, email, passsword, contact) => {
    const employee = {
        name: name,
        email: email,
        passsword: passsword,
        contact: contact
    };
    employees.push(employee);
    console.log('Employee registered successfully:');
}

const login = (email, passsword) => {
    let found = false;
    employees.forEach((employee) => {
        if (employee.email === email && employee.passsword === passsword) {
            found = true;
            console.log('Login successful. Welcome, ' + employee.name + '!');
        }
    });
    if (!found) {
        console.log('Login failed. Invalid email or password.');
    }
};

export { register, login };