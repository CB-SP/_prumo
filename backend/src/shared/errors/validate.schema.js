import AppError from "./AppError.js"

const validateSchema = (schema, data) => {
    const validatedData = schema.safeParse(data)

    if (!validatedData.success) {
        throw new AppError("Dados inválidos", 400)
    }

    return validatedData.data
}

export default validateSchema