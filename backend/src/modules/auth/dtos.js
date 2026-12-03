export const loginDto = (data) => {
    const { email, password } = data

    return {
        "email": email,
        "password": password
    }
}