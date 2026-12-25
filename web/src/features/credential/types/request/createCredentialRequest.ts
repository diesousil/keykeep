export default interface CreateCredentialRequest {
    title: string;
    description?: string;
    url?: string;
    username?: string;
    password: string;
    observations?: string;
    tags?: string[];
}