export { };

declare global {
    namespace NodeJS {
        interface ProcessEnv {
            JWT_SECRET: string;
            POSTGRES_USERNAME: string;
            POSTGRES_PASSWORD: string;
            POSTGRES_DB: string;
            POSTGRES_HOST: string;
            PORT: number;
        }
    }
}