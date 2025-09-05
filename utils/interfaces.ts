export enum Role {
    User = "user",
    Bot = "model",
}

export interface Message {
    role: Role;
    content: string;
    imageUrl?: string;
    prompt?: string;
}

export interface Chat {
    id: number;
    title: string;
}