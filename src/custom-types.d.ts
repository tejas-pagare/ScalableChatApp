interface AuthUser {
    id?: number;
    email: string;
    name : string;
    image?: string;
    google_id?:string
}

// explain the below code to me
// This code is a TypeScript declaration merging that extends the Express Request interface
// to include an optional user property of type AuthUser. This allows us to attach
// authenticated user information to the request object in Express applications.
declare namespace Express {
    export interface Request {
        user?: AuthUser;
    }
}