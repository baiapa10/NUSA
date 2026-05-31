import { ZodError } from "zod";
import { CustomError } from "./customError";

interface IErrorResponse {
    errors: string[];
    status: number;
}

export function errorHandler(error: Error): IErrorResponse {
    if (error instanceof ZodError) {
        const errors = error.issues.map((issue) => {
            const field = issue.path.length ? issue.path.join(".") : "body";
            return `${field}: ${issue.message}`;
        });
        return {
            errors,
            status: 400
        };

    } else if (error instanceof CustomError){
        return {
            errors: [error.message],
            status: error.status
        }
    } else{
        return {
            errors: ["Internal Server Error"],
            status: 500
        }
    }
}