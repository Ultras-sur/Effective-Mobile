export { };
import express from "express";

declare global {
    namespace Express {
        interface Request {
            user: Record<string, any>
        }
        interface Response {
            user: Record<string, any>
        }
    }
}