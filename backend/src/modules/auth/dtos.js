export const loginDto = (data) => {
    const { email, password } = data

    return {
        "email": email,
        "password": password
    }
}

export const refreshDto = (data) => {
    const { refresh_token } = data

    return {
        refresh_token
    }
}