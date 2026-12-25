export default interface EditCredentialRequest {
    title?: string;
    description?: string;
    url?: string;
    username?: string;
    observations?: string;
    tags?: string[];
}